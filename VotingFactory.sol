// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title VotingFactory
 * @dev 母合約：負責建立多個 Voting 子合約（每一場投票一個合約）
 */
contract VotingFactory {
    address public owner;
    Voting[] private votings; // 所有投票子合約

    event VotingCreated(address indexed votingAddress, uint indexed index);

    modifier onlyOwner() {
        require(msg.sender == owner, "Factory: Not owner");
        _; // 把 modifier 檢查完後，接著執行原本的 function 內容。
    }

    constructor() {
        owner = msg.sender;
    }

    /**
     * @dev 建立一個新的投票子合約（同時指定開始/結束時間）
     * 傳入的是「台灣時間」(UTC+8)
     */
    // external => 只能從「合約外部」呼叫（例如前端 DApp、其他合約），不能在這個 Factory 合約內用普通方式呼叫
    function createVoting(
        uint startYear,
        uint startMonth,
        uint startDay,
        uint startHour,
        uint startMinute,
        uint endYear,
        uint endMonth,
        uint endDay,
        uint endHour,
        uint endMinute
    ) external onlyOwner returns (address votingAddr) {
        Voting voting = new Voting(
            msg.sender,
            startYear,
            startMonth,
            startDay,
            startHour,
            startMinute,
            endYear,
            endMonth,
            endDay,
            endHour,
            endMinute
        );
        votings.push(voting); // 記錄到 Factory 的列表裡
        votingAddr = address(voting); // 轉成地址並回傳
        emit VotingCreated(votingAddr, votings.length - 1);
    }

    /// 回傳目前已建立幾場投票
    function getVotingCount() external view returns (uint) {
        return votings.length;
    }

    /// 取得第 index 場投票的合約地址
    function getVotingAt(uint index) external view returns (address) {
        require(index < votings.length, "Index out of range");
        return address(votings[index]);
    }

    /// 方便前端使用：取得最新建立的投票合約
    function getLatestVoting() external view returns (address) {
        require(votings.length > 0, "No voting created yet");
        return address(votings[votings.length - 1]);
    }

    /// 取得所有已建立投票的 index 與子合約地址
    function getAllVotings()
        external
        view
        returns (uint[] memory indices, address[] memory addrs)
    {
        uint len = votings.length;
        indices = new uint[](len);
        addrs   = new address[](len);

        for (uint i = 0; i < len; i++) {
            indices[i] = i;
            addrs[i]   = address(votings[i]);
        }
    }
}

/**
 * @title Voting
 * @dev 子合約：單一場投票的完整邏輯
 */
contract Voting {
    struct Candidate {
        string name;
        uint voteCount;
    }

    Candidate[] public candidates;

    // 是否具備投票資格
    mapping(address => bool) public isVoter;
    // 是否已經「完成最終投票」（完成揭露）
    mapping(address => bool) public hasVoted;
    // 是否已經送出 commit（承諾）
    mapping(address => bool) public hasCommitted;
    // 每個地址對應的 commit hash
    mapping(address => bytes32) public commitHash;

    // 紀錄所有被加入的 voter 地址
    address[] public voterList;

    uint private startTime;      // 整個投票流程開始時間（Commit 開始）
    uint private commitEndTime;  // Commit 結束時間 / Reveal 開始時間
    uint private endTime;        // Reveal 結束時間（整個投票結束）
    address public owner;

    /// 🔔（可選）事件，讓前端監聽批次匯入情況
    event VoterAdded(address indexed voter);
    event VotersBatchAdded(uint count);

    /**
     * @dev 子合約 constructor
     * - _owner：這場投票的管理者（由 Factory 傳入 msg.sender）
     * - 時間參數為「台灣時間」，在內部轉成 UTC 後儲存
     */
    constructor(
        address _owner,
        uint startYear,
        uint startMonth,
        uint startDay,
        uint startHour,
        uint startMinute,
        uint endYear,
        uint endMonth,
        uint endDay,
        uint endHour,
        uint endMinute
    ) {
        owner = _owner;

        // 將「台灣時間」轉成 UTC 後再存進來（UTC = local - 8 小時）
        uint startLocal = _toTimestamp(startYear, startMonth, startDay, startHour, startMinute, 0);
        uint endLocal   = _toTimestamp(endYear,   endMonth,   endDay,   endHour,   endMinute,   59);

        startTime = startLocal - 8 * 3600;
        endTime   = endLocal   - 8 * 3600;

        require(endTime > startTime, "End time must be after start time");

        // Commit 結束時間 = 結束時間的前二分鐘
        commitEndTime = endTime - 2 * 60; // endTime 前 2 分鐘（120 秒）
        require(commitEndTime > startTime, "Commit end must be after start time");
    }

    // ---------- Internal Date Utilities ----------

    function _isLeapYear(uint year) internal pure returns (bool) {
        if (year % 4 != 0) return false;
        if (year % 100 != 0) return true;
        if (year % 400 != 0) return false;
        return true;
    }

    function _daysInMonth(uint year, uint month) internal pure returns (uint) {
        if (
            month == 1 || month == 3 || month == 5 ||
            month == 7 || month == 8 || month == 10 || month == 12
        ) {
            return 31;
        }
        if (month == 4 || month == 6 || month == 9 || month == 11) {
            return 30;
        }
        if (month == 2) {
            return _isLeapYear(year) ? 29 : 28;
        }
        revert("Invalid month");
    }

    // year/month/day/hour/min/sec -> timestamp (UTC)
    function _toTimestamp(
        uint year,
        uint month,
        uint day,
        uint hour,
        uint minute,
        uint second
    ) internal pure returns (uint timestamp) {
        uint totalDays;
        for (uint y = 1970; y < year; y++) {
            totalDays += _isLeapYear(y) ? 366 : 365;
        }
        for (uint m = 1; m < month; m++) {
            totalDays += _daysInMonth(year, m);
        }
        totalDays += (day - 1);
        timestamp = totalDays * 1 days
            + hour * 1 hours
            + minute * 1 minutes
            + second * 1 seconds;
    }

    // timestamp -> (year,month,day,hour,minute) [UTC+8]
    function _timestampToDateTime(uint timestamp)
        internal
        pure
        returns (uint year, uint month, uint day, uint hour, uint minute)
    {
        // 調整成台灣時間 (UTC+8)
        timestamp += 8 * 3600;

        uint SECONDS_PER_DAY = 86400;
        uint LEAP_YEAR_IN_SECONDS = 31622400;
        uint YEAR_IN_SECONDS = 31536000;

        year = 1970;
        uint secondsAccountedFor = 0;

        // 計算是哪一年
        while (true) {
            uint secondsInYear = _isLeapYear(year) ? LEAP_YEAR_IN_SECONDS : YEAR_IN_SECONDS;
            if (timestamp < secondsAccountedFor + secondsInYear) {
                break;
            }
            secondsAccountedFor += secondsInYear;
            year++;
        }

        // 計算當年的第幾天 & 當天剩餘秒數
        uint secondsRemaining = timestamp - secondsAccountedFor;
        uint dayOfYear = secondsRemaining / SECONDS_PER_DAY;
        secondsRemaining -= dayOfYear * SECONDS_PER_DAY;

        // 換算成月份與日期
        uint[12] memory monthDays = [
            uint(31),
            _isLeapYear(year) ? 29 : 28,
            31,
            30,
            31,
            30,
            31,
            31,
            30,
            31,
            30,
            31
        ];

        month = 1;
        for (uint i = 0; i < 12; i++) {
            if (dayOfYear < monthDays[i]) {
                day = dayOfYear + 1;
                break;
            }
            dayOfYear -= monthDays[i];
            month++;
        }

        // 計算當天的「時 & 分」
        hour = secondsRemaining / 3600;
        minute = (secondsRemaining % 3600) / 60;
    }

    // uint -> string
    function _uintToString(uint value) internal pure returns (string memory) {
        if (value == 0) {
            return "0";
        }
        uint temp = value;
        uint digits;
        while (temp != 0) {
            digits++;
            temp /= 10;
        }
        bytes memory buffer = new bytes(digits);
        while (value != 0) {
            digits -= 1;
            buffer[digits] = bytes1(uint8(48 + uint(value % 10)));
            value /= 10;
        }
        return string(buffer);
    }

    // format: "YYYY/MM/DD/HH:MM"
    function _formatDateTime(uint timestamp) internal pure returns (string memory) {
        (uint year, uint month, uint day, uint hour, uint minute) = _timestampToDateTime(timestamp);
        return string(
            abi.encodePacked(
                _uintToString(year), "/",
                _uintToString(month), "/",
                _uintToString(day), "/",
                _uintToString(hour), ":",
                _uintToString(minute)
            )
        );
    }

    // ---------- Modifiers ----------

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    // 投票開始前（仍可新增候選人 / voter）
    modifier onlyBeforeStart() {
        // 若之後要啟用時間限制，可以打開這行：
        require(block.timestamp < startTime, "Voting already started");
        _;
    }

    // Commit 階段：送出 hash
    modifier inCommitPhase() {
        require(block.timestamp >= startTime, "Commit not started");
        require(block.timestamp <= commitEndTime, "Commit phase ended");
        _;
    }

    // Reveal 階段：揭露真正投票
    modifier inRevealPhase() {
        require(block.timestamp > commitEndTime, "Reveal not started");
        require(block.timestamp <= endTime, "Reveal phase ended");
        _;
    }

    // ---------- API 0：候選人 / Voter 管理 + 投票 ----------

    // 0-1. 新增候選人（只能在投票開始前）
    function API0_addCandidate(string memory _name) public onlyOwner onlyBeforeStart {
        candidates.push(Candidate({name: _name, voteCount: 0}));
    }

    // 0-2. 新增單一 voter
    function API0_addVoter(address _voter)
        public
        onlyOwner
        onlyBeforeStart
    {
        require(!isVoter[_voter], "Already registered");
        isVoter[_voter] = true;
        voterList.push(_voter);
        emit VoterAdded(_voter);
    }

    // 🆕 0-2b. 批次新增 voter（可多次呼叫，配合 .txt 分批匯入）
    function API0_addVoters(address[] memory _voters)
        public
        onlyOwner
        onlyBeforeStart
    {
        uint added = 0;
        for (uint i = 0; i < _voters.length; i++) {
            address v = _voters[i];
            if (v == address(0)) {
                continue; // 忽略 0x0
            }
            if (!isVoter[v]) { // 避免重複
                isVoter[v] = true;
                voterList.push(v);
                emit VoterAdded(v);
                added++;
            }
        }
        if (added > 0) {
            emit VotersBatchAdded(added);
        }
    }

    // 0-3. Commit 投票：只提交雜湊，不直接加票
    // hash = keccak256(abi.encodePacked(candidateIndex, salt));
    function API0_commitVote(bytes32 _hash) public inCommitPhase {
        require(isVoter[msg.sender], "Not eligible");
        require(!hasCommitted[msg.sender], "Already committed");

        commitHash[msg.sender] = _hash;
        hasCommitted[msg.sender] = true;
    }

    // 0-4. Reveal 投票：揭露真正候選人 + salt，這時才加票
    function API0_revealVote(uint candidateIndex, bytes32 salt) public inRevealPhase {
        require(isVoter[msg.sender], "Not eligible");
        require(hasCommitted[msg.sender], "No commit");
        require(!hasVoted[msg.sender], "Already revealed");
        require(candidateIndex < candidates.length, "Invalid candidate index");

        bytes32 expected = keccak256(abi.encodePacked(candidateIndex, salt));
        require(commitHash[msg.sender] == expected, "Commitment mismatch");

        hasVoted[msg.sender] = true;
        candidates[candidateIndex].voteCount += 1;
    }

    // 0-5. 公布得票最高者（若平手則視為沒有勝者）
    function API0_announceWinner()
        public
        view
        returns (string memory winnerName, uint winnerVotes, uint winnerIndex)
    {
        require(block.timestamp > endTime, "Voting not ended yet");
        require(candidates.length > 0, "No candidates");

        uint highestVotes = 0;
        uint winningIndex = 0;
        uint countHighest = 0;

        for (uint i = 0; i < candidates.length; i++) {
            uint votes = candidates[i].voteCount;

            if (votes > highestVotes) {
                highestVotes = votes;
                winningIndex = i;
                countHighest = 1;
            } else if (votes == highestVotes && votes > 0) {
                countHighest += 1;
            }
        }

        require(highestVotes > 0, "No votes cast");
        require(countHighest == 1, "Tie: no winner");

        winnerName = candidates[winningIndex].name;
        winnerVotes = highestVotes;
        winnerIndex = winningIndex;
    }

    // ---------- API 1：時間相關 ----------

    function API1_TimeInfoAll()
        public
        view
        returns (string memory startFormatted, string memory commitEndFormatted, string memory endFormatted)
    {
        startFormatted      = _formatDateTime(startTime);
        commitEndFormatted  = _formatDateTime(commitEndTime);
        endFormatted        = _formatDateTime(endTime);
    }

    function API1_getCurrentTime() public view returns (string memory currentFormatted) {
        currentFormatted = _formatDateTime(block.timestamp);
    }

    function API1_timeLeft() public view returns (uint secondsLeft) {
        if (block.timestamp >= endTime) return 0;
        return endTime - block.timestamp;
    }

    // ---------- API 2：狀態 ----------

    function API2_getStatus() public view returns (string memory) {
        if (block.timestamp < startTime) {
            return "Candidate/Voter stage (can add)";
        } else if (block.timestamp <= commitEndTime) {
            return "Commit stage (submit vote hash)";
        } else if (block.timestamp <= endTime) {
            return "Reveal stage (reveal vote)";
        } else {
            return "Voting ended";
        }
    }

    // ---------- API 3：查詢 ----------

    function API3_getCandidates() public view returns (Candidate[] memory) {
        Candidate[] memory list = new Candidate[](candidates.length);
        for (uint i = 0; i < candidates.length; i++) {
            list[i] = candidates[i];
        }
        return list;
    }

    function API3_getVoters() public view returns (address[] memory) {
        return voterList;
    }
}
