/**************************************************
 * 1. 合約常數
 **************************************************/

// === TODO: 請填入實際的 VotingFactory 地址 ===
const FACTORY_ADDRESS = "0x27149a934FAc465c58ABAFe15EE520470e705F36";


// === VotingFactory ABI ===
const FACTORY_ABI = [
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "votingAddress",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "index",
				"type": "uint256"
			}
		],
		"name": "VotingCreated",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "startYear",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "startMonth",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "startDay",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "startHour",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "startMinute",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "endYear",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "endMonth",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "endDay",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "endHour",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "endMinute",
				"type": "uint256"
			}
		],
		"name": "createVoting",
		"outputs": [
			{
				"internalType": "address",
				"name": "votingAddr",
				"type": "address"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getAllVotings",
		"outputs": [
			{
				"internalType": "uint256[]",
				"name": "indices",
				"type": "uint256[]"
			},
			{
				"internalType": "address[]",
				"name": "addrs",
				"type": "address[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getLatestVoting",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "index",
				"type": "uint256"
			}
		],
		"name": "getVotingAt",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getVotingCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]

// === Voting 合約 ABI ===
const VOTING_ABI = [
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_owner",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "startYear",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "startMonth",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "startDay",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "startHour",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "startMinute",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "endYear",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "endMonth",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "endDay",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "endHour",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "endMinute",
				"type": "uint256"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "voter",
				"type": "address"
			}
		],
		"name": "VoterAdded",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "count",
				"type": "uint256"
			}
		],
		"name": "VotersBatchAdded",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_name",
				"type": "string"
			}
		],
		"name": "API0_addCandidate",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_voter",
				"type": "address"
			}
		],
		"name": "API0_addVoter",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address[]",
				"name": "_voters",
				"type": "address[]"
			}
		],
		"name": "API0_addVoters",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "API0_announceWinner",
		"outputs": [
			{
				"internalType": "string",
				"name": "winnerName",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "winnerVotes",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "winnerIndex",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "_hash",
				"type": "bytes32"
			}
		],
		"name": "API0_commitVote",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "candidateIndex",
				"type": "uint256"
			},
			{
				"internalType": "bytes32",
				"name": "salt",
				"type": "bytes32"
			}
		],
		"name": "API0_revealVote",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "API1_TimeInfoAll",
		"outputs": [
			{
				"internalType": "string",
				"name": "startFormatted",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "commitEndFormatted",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "endFormatted",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "API1_getCurrentTime",
		"outputs": [
			{
				"internalType": "string",
				"name": "currentFormatted",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "API1_timeLeft",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "secondsLeft",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "API2_getStatus",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "API3_getCandidates",
		"outputs": [
			{
				"components": [
					{
						"internalType": "string",
						"name": "name",
						"type": "string"
					},
					{
						"internalType": "uint256",
						"name": "voteCount",
						"type": "uint256"
					}
				],
				"internalType": "struct Voting.Candidate[]",
				"name": "",
				"type": "tuple[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "API3_getVoters",
		"outputs": [
			{
				"internalType": "address[]",
				"name": "",
				"type": "address[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "candidates",
		"outputs": [
			{
				"internalType": "string",
				"name": "name",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "voteCount",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "commitHash",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "hasCommitted",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "hasVoted",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "isVoter",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "voterList",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]


/**************************************************
 * 2. 全域變數 & DOM 元素
 **************************************************/

// 全域狀態
let provider, signer, factoryContract, votingContract;
let currentAccount = null;

// DOM 元素
const accountLabel = document.getElementById("account");
const connectBtn = document.getElementById("connectBtn");
const loadVotingsBtn = document.getElementById("loadVotingsBtn");
const votingSelect = document.getElementById("votingSelect");
const currentVotingAddressLabel = document.getElementById("currentVotingAddress");
const factoryStatus = document.getElementById("factoryStatus");
const voterEligibilityLabel = document.getElementById("voterEligibility");

const roleLabel = document.getElementById("roleLabel");
const ownerAddressLabel = document.getElementById("ownerAddress");
const statusTextLabel = document.getElementById("statusText");
const startTimeLabel = document.getElementById("startTimeLabel");
const commitEndLabel = document.getElementById("commitEndLabel");
const endTimeLabel = document.getElementById("endTimeLabel");
const currentTimeLabel = document.getElementById("currentTimeLabel");
const timeLeftLabel = document.getElementById("timeLeftLabel");

const creatorPanel = document.getElementById("creatorPanel");
const voterPanel = document.getElementById("voterPanel");

// Creator panel 元素
const candidateNameInput = document.getElementById("candidateNameInput");
const addCandidateBtn = document.getElementById("addCandidateBtn");
const candidateStatus = document.getElementById("candidateStatus");
const candidateList = document.getElementById("candidateList");
const candidateListForVoter = document.getElementById("candidateListForVoter");
const refreshCandidatesBtn = document.getElementById("refreshCandidatesBtn");

const voterListInput = document.getElementById("voterListInput");
const importVotersBtn = document.getElementById("importVotersBtn");
const voterImportStatus = document.getElementById("voterImportStatus");
const voterList = document.getElementById("voterList");

const announceWinnerBtn = document.getElementById("announceWinnerBtn");
const winnerInfo = document.getElementById("winnerInfo");

// Voter panel 元素
const candidateIndexInput = document.getElementById("candidateIndex");
const saltInput = document.getElementById("salt");
const commitBtn = document.getElementById("commitBtn");

const revealCandidateIndexInput = document.getElementById("revealCandidateIndex");
const revealSaltInput = document.getElementById("revealSalt");
const revealBtn = document.getElementById("revealBtn");
const voterStatus = document.getElementById("voterStatus");

// 建立 Voting 的 input
const startYearInput = document.getElementById("startYear");
const startMonthInput = document.getElementById("startMonth");
const startDayInput = document.getElementById("startDay");
const startHourInput = document.getElementById("startHour");
const startMinuteInput = document.getElementById("startMinute");
const endYearInput = document.getElementById("endYear");
const endMonthInput = document.getElementById("endMonth");
const endDayInput = document.getElementById("endDay");
const endHourInput = document.getElementById("endHour");
const endMinuteInput = document.getElementById("endMinute");
const createVotingBtn = document.getElementById("createVotingBtn");

/**************************************************
 * 3. 小工具：設定狀態文字
 **************************************************/

// 工具：設定狀態顏色
function setStatus(el, msg, isError = false) {
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("error", "success");
  if (msg) {
    el.classList.add(isError ? "error" : "success");
  }
}


/**************************************************
 * 4. 連接 MetaMask（簡單檢查是否 Sepolia）
 **************************************************/

// 🔄 重置 Voting 介面 & 狀態（切換錢包或重新連線時使用）
function resetVotingUI() {
  // 清除選擇的 Voting 合約
  votingContract = null;

  // 清空 Voting 下拉式選單
  if (votingSelect) {
    votingSelect.innerHTML = '<option value="">（請選擇 Voting 合約）</option>';
  }

  // 重置目前正在使用的合約地址顯示
  if (currentVotingAddressLabel) {
    currentVotingAddressLabel.textContent = "目前使用的 Voting 合約：無";
  }

  // 🔄 **同時清除「已讀取 3 筆 Voting 合約」這類狀態文字**
  if (factoryStatus) {
    factoryStatus.textContent = "";
    factoryStatus.classList.remove("error", "success");
  }

  // 隱藏 Creator / Voter 面板
  if (creatorPanel) creatorPanel.classList.add("hidden");
  if (voterPanel) voterPanel.classList.add("hidden");

  // 清除 voter 資格文字
  if (voterEligibilityLabel) {
    voterEligibilityLabel.textContent = "";
    voterEligibilityLabel.classList.remove("error", "success");
  }

  // 清除候選人列表
  if (candidateList) candidateList.innerHTML = "";
  if (candidateListForVoter) candidateListForVoter.innerHTML = "";

  // 清除 voters 列表
  if (voterList) voterList.innerHTML = "";

  // 清除 winner 顯示
  if (winnerInfo) {
    winnerInfo.textContent = "";
    winnerInfo.classList.remove("error", "success");
  }
}


// 取得 MetaMask provider（避免 Brave 或多錢包衝突）
function getMetaMaskProvider() {
  if (!window.ethereum) {
    throw new Error("No Ethereum provider found（需要安裝 MetaMask）");
  }

  if (window.ethereum.providers && window.ethereum.providers.length) {
    const metamask = window.ethereum.providers.find((p) => p.isMetaMask);
    if (metamask) return metamask;
  }

  if (window.ethereum.isMetaMask) {
    return window.ethereum;
  }

  console.warn("找不到 isMetaMask provider，暫時使用 window.ethereum");
  return window.ethereum;
}

// 確保目前在 Sepolia（chainId = 11155111）
async function ensureSepoliaNetwork() {
  const mm = getMetaMaskProvider();
  const sepoliaChainId = "0xaa36a7"; // 16 進位 11155111

  const currentChainId = await mm.request({ method: "eth_chainId" });

  if (currentChainId !== sepoliaChainId) {
    try {
      await mm.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: sepoliaChainId }],
      });
    } catch (switchError) {
      alert("請在 MetaMask 中切換到 Sepolia 測試網後，再重新整理頁面。");
      throw switchError;
    }
  }
}

// 連接 MetaMask
async function connectWallet() {
  try {
    await ensureSepoliaNetwork(); // 強制切到 Sepolia

    const mm = getMetaMaskProvider();
    provider = new ethers.BrowserProvider(mm);
    signer = await provider.getSigner();
    currentAccount = await signer.getAddress();

    const network = await provider.getNetwork();
    console.log("Network:", network);
    alert(`目前連線的網路: ${network.name}, chainId = ${network.chainId}`);

    accountLabel.innerText = `Connected: ${currentAccount}`;
    factoryContract = new ethers.Contract(FACTORY_ADDRESS, FACTORY_ABI, signer);

    // 🔄 一旦重新連線 → 清掉所有 Voting UI 狀態
    resetVotingUI();

    // 🔐 監聽帳號切換事件（accountsChanged）
    if (mm.removeAllListeners) {
      mm.removeAllListeners("accountsChanged"); // 防止綁定多次
    }

    mm.on("accountsChanged", async (accounts) => {
      console.log("MetaMask 帳號切換 →", accounts);

      // 🔄 切帳號 = 立刻清空 Voting UI 避免誤導
      resetVotingUI();

      if (!accounts || accounts.length === 0) {
        currentAccount = null;
        accountLabel.innerText = "尚未連接";
        factoryContract = null;
        return;
      }

      // 更新新帳號
      currentAccount = accounts[0];
      accountLabel.innerText = `Connected: ${currentAccount}`;

      // signer 必須重新抓
      signer = await provider.getSigner();
      factoryContract = new ethers.Contract(FACTORY_ADDRESS, FACTORY_ABI, signer);

      console.log("已更新 signer / currentAccount");
    });

  } catch (err) {
    console.error(err);
    accountLabel.innerText = "連接失敗";
  }
}


connectBtn.onclick = connectWallet;

/**************************************************
 * 5. VotingFactory：讀取 / 建立 / 選擇 Voting
 **************************************************/

// 從 Factory 讀取所有 Voting 合約
async function loadVotings() {
  if (!factoryContract) {
    setStatus(factoryStatus, "請先連接錢包", true);
    return;
  }
  try {
    setStatus(factoryStatus, "讀取中...");

    // getAllVotings 回傳 [indices, addrs]
    const [indices, addrs] = await factoryContract.getAllVotings();

    votingSelect.innerHTML = '<option value="">（請選擇 Voting 合約）</option>';

    addrs.forEach((addr, i) => {
      const opt = document.createElement("option");
      const idxStr = indices[i]?.toString?.() ?? String(indices[i]);
      opt.value = addr;
      opt.textContent = `#${idxStr} - ${addr}`;
      votingSelect.appendChild(opt);
    });

    setStatus(factoryStatus, `已讀取 ${addrs.length} 筆 Voting 合約`, false);
  } catch (err) {
    console.error(err);
    setStatus(factoryStatus, "讀取 Voting 失敗，請檢查 Factory ABI / 地址", true);
  }
}

loadVotingsBtn.onclick = loadVotings;

// 選擇某個 Voting 合約
async function onVotingSelected() {
  const addr = votingSelect.value;
  if (!addr) {
    votingContract = null;
    currentVotingAddressLabel.textContent = "目前使用的 Voting 合約：無";
    creatorPanel.classList.add("hidden");
    voterPanel.classList.add("hidden");
    if (voterEligibilityLabel) {
      voterEligibilityLabel.textContent = "";
      voterEligibilityLabel.classList.remove("error", "success");
    }
    return;
  }
  votingContract = new ethers.Contract(addr, VOTING_ABI, signer);
  currentVotingAddressLabel.textContent = `目前使用的 Voting 合約：${addr}`;
  await refreshVotingInfo();
}

votingSelect.onchange = onVotingSelected;

// 建立新的 Voting（透過 Factory）
async function createVoting() {
  if (!factoryContract) {
    setStatus(factoryStatus, "請先連接錢包", true);
    return;
  }
  try {
    const startYear = BigInt(startYearInput.value || "0");
    const startMonth = BigInt(startMonthInput.value || "0");
    const startDay = BigInt(startDayInput.value || "0");
    const startHour = BigInt(startHourInput.value || "0");
    const startMinute = BigInt(startMinuteInput.value || "0");
    const endYear = BigInt(endYearInput.value || "0");
    const endMonth = BigInt(endMonthInput.value || "0");
    const endDay = BigInt(endDayInput.value || "0");
    const endHour = BigInt(endHourInput.value || "0");
    const endMinute = BigInt(endMinuteInput.value || "0");

    setStatus(factoryStatus, "建立 Voting 中，請稍候...");
    const tx = await factoryContract.createVoting(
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
    const receipt = await tx.wait();

    // 若事件有帶 votingAddress 就抓出來（沒有就單純重載列表）
    let newVotingAddress = null;
    if (receipt.logs && receipt.logs.length > 0) {
      try {
        const log = receipt.logs[0];
        if (log.args && log.args.votingAddress) {
          newVotingAddress = log.args.votingAddress;
        }
      } catch (e) {
        console.warn("解析 VotingCreated 事件失敗，改用重新載入列表", e);
      }
    }

    setStatus(factoryStatus, "建立完成！請重新讀取 Voting 列表。", false);
    await loadVotings();

    if (newVotingAddress) {
      votingSelect.value = newVotingAddress;
      await onVotingSelected();
    }
  } catch (err) {
    console.error(err);
    setStatus(factoryStatus, "建立 Voting 失敗，請檢查 Factory 介面與參數", true);
  }
}

createVotingBtn.onclick = createVoting;


/**************************************************
 * 6. Voting 合約資訊：角色 / 狀態 / 時間
 **************************************************/

// 依目前 account / owner 決定顯示哪個面板
async function refreshVotingInfo() {
  if (!votingContract || !signer) return;
  try {
    const owner = await votingContract.owner();
    ownerAddressLabel.textContent = owner;

    const account = currentAccount || (await signer.getAddress());
    currentAccount = account;

    // 決定顯示 Creator / Voter 面板
    if (owner.toLowerCase() === account.toLowerCase()) {
      roleLabel.textContent = "Creator（合約擁有者）";
      creatorPanel.classList.remove("hidden");
      voterPanel.classList.remove("hidden");  // ✅ 若你希望 Creator 也能投票，可以改成顯示兩個面板
    } else {
      roleLabel.textContent = "Voter";
      creatorPanel.classList.add("hidden");
      voterPanel.classList.remove("hidden");
    }

    // ✅ 檢查目前連接錢包是否有投票資格 & 投票進度
	if (voterEligibilityLabel) {
		try {
			// 一次平行查三個狀態
			const [isVoter, committed, voted] = await Promise.all([
			votingContract.isVoter(account),
			votingContract.hasCommitted(account),
			votingContract.hasVoted(account),
			]);

			voterEligibilityLabel.classList.remove("error", "success");

			if (!isVoter && owner.toLowerCase() !== account.toLowerCase()) {
			// 沒有投票資格
			voterEligibilityLabel.textContent = "你目前不在這一場 Voting 的 voter 名單中 ❌";
			voterEligibilityLabel.classList.add("error");
			} else {
			// 有投票資格（可以視情況把 owner 也算進去）
			let msg = "你對這一場 Voting 擁有投票資格 ✅";

			if (!committed && !voted) {
				msg += "（尚未投票：請先進行 Commit）";
			} else if (committed && !voted) {
				msg += "（已 Commit，尚未 Reveal）";
			} else if (voted) {
				msg += "（已完成投票 ✅）";
			}

			voterEligibilityLabel.textContent = msg;
			voterEligibilityLabel.classList.add("success");
			}
		} catch (e) {
			console.error("檢查投票資格 / 投票狀態時發生錯誤：", e);
			voterEligibilityLabel.textContent = "無法確認投票資格與投票狀態（請稍後再試）";
			voterEligibilityLabel.classList.remove("success");
			voterEligibilityLabel.classList.add("error");
		}
	}


    // 下面維持原本的狀態/時間更新
    const statusStr = await votingContract.API2_getStatus();
    statusTextLabel.textContent = statusStr;

    const [startFormatted, commitEndFormatted, endFormatted] =
      await votingContract.API1_TimeInfoAll();
    startTimeLabel.textContent = startFormatted;
    commitEndLabel.textContent = commitEndFormatted;
    endTimeLabel.textContent = endFormatted;

    const currentTime = await votingContract.API1_getCurrentTime();
    currentTimeLabel.textContent = currentTime;

    const timeLeft = await votingContract.API1_timeLeft();
    timeLeftLabel.textContent = timeLeft.toString();

    await refreshCandidates();
    await refreshVoters();
  } catch (err) {
    console.error(err);
    statusTextLabel.textContent = "讀取投票資訊失敗，請檢查合約狀態";
  }
}

/**************************************************
 * 7. Creator 面板：候選人 & Voter 管理
 **************************************************/

function syncCandidateListToVoter() {
    candidateListForVoter.innerHTML = candidateList.innerHTML;
}
// 讀取候選人列表
async function refreshCandidates() {
  if (!votingContract) return;
  try {
    const candidates = await votingContract.API3_getCandidates();
    candidateList.innerHTML = "";
    candidates.forEach((c, idx) => {
      const li = document.createElement("li");
      li.textContent = `Index ${idx} - ${c.name}（得票：${c.voteCount}）`;
      candidateList.appendChild(li);
    });
	syncCandidateListToVoter();
  } catch (err) {
    console.error(err);
  }
}

if (refreshCandidatesBtn) {
  refreshCandidatesBtn.onclick = async () => {
    if (!votingContract) {
      setStatus(candidateStatus, "請先選擇 Voting 合約", true);
      return;
    }
    setStatus(candidateStatus, "重新載入候選人列表中...");
    await refreshCandidates();
    setStatus(candidateStatus, "候選人列表已更新！", false);
  };
}

// 讀取 voter 列表
async function refreshVoters() {
  if (!votingContract) return;
  try {
    const voters = await votingContract.API3_getVoters();
    voterList.innerHTML = "";
    voters.forEach((addr, idx) => {
      const li = document.createElement("li");
      li.textContent = `#${idx} - ${addr}`;
      voterList.appendChild(li);
    });
  } catch (err) {
    console.error(err);
  }
}

// Creator：新增候選人
addCandidateBtn.onclick = async () => {
  if (!votingContract) {
    setStatus(candidateStatus, "請先選擇 Voting 合約", true);
    return;
  }
  const name = candidateNameInput.value.trim();
  if (!name) {
    setStatus(candidateStatus, "候選人名稱不可為空", true);
    return;
  }
  try {
    setStatus(candidateStatus, "送出交易中...");
    const tx = await votingContract.API0_addCandidate(name);
    await tx.wait();
    setStatus(candidateStatus, "新增候選人成功！", false);
    candidateNameInput.value = "";
    await refreshCandidates();
  } catch (err) {
    console.error(err);
    setStatus(candidateStatus, "新增候選人失敗，請檢查合約狀態", true);
  }
};

// Creator：匯入 voter 清單（一行一個地址）
importVotersBtn.onclick = async () => {
  if (!votingContract) {
    setStatus(voterImportStatus, "請先選擇 Voting 合約", true);
    return;
  }
  const text = voterListInput.value.trim();
  if (!text) {
    setStatus(voterImportStatus, "請貼上至少一個地址", true);
    return;
  }
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) {
    setStatus(voterImportStatus, "沒有有效的地址", true);
    return;
  }

  try {
    setStatus(voterImportStatus, `匯入中，共 ${lines.length} 筆...`);
    for (const addr of lines) {
      try {
        const tx = await votingContract.API0_addVoter(addr);
        await tx.wait();
      } catch (innerErr) {
        console.error("匯入失敗（略過）:", addr, innerErr);
      }
    }
    setStatus(voterImportStatus, "匯入完成（部分失敗請看 console）", false);
    await refreshVoters();
  } catch (err) {
    console.error(err);
    setStatus(voterImportStatus, "匯入 voter 失敗", true);
  }
};

// Creator：宣布得票結果
announceWinnerBtn.onclick = async () => {
  if (!votingContract) {
    setStatus(winnerInfo, "請先選擇 Voting 合約", true);
    return;
  }
  try {
    setStatus(winnerInfo, "讀取結果中...");
    const [winnerName, winnerVotes, winnerIndex] =
      await votingContract.API0_announceWinner();
    setStatus(
      winnerInfo,
      `得票最高為：${winnerName}（Index: ${winnerIndex}，票數：${winnerVotes}）`,
      false
    );
  } catch (err) {
    console.error(err);
    setStatus(winnerInfo, "讀取結果失敗，可能尚未結束或無任何投票", true);
  }
};

/**************************************************
 * 8. Voter 面板：Commit / Reveal 投票
 **************************************************/

// Voter：Commit Vote
commitBtn.onclick = async () => {
  if (!votingContract) {
    setStatus(voterStatus, "請先選擇 Voting 合約", true);
    return;
  }
  const indexStr = candidateIndexInput.value;
  const salt = saltInput.value.trim();
  if (!indexStr || !salt) {
    setStatus(voterStatus, "請輸入 candidateIndex 與 salt", true);
    return;
  }
  try {
    const index = BigInt(indexStr);
    const fullSalt = ethers.zeroPadValue(ethers.toUtf8Bytes(salt), 32);
    const hash = ethers.solidityPackedKeccak256(
      ["uint256", "bytes32"],
      [index, fullSalt]
    );
    console.log("Commit hash:", hash);
    setStatus(voterStatus, "送出 Commit 交易中...");
    const tx = await votingContract.API0_commitVote(hash);
    await tx.wait();
    setStatus(voterStatus, "✅ Vote committed!", false);
  } catch (err) {
    console.error(err);
    setStatus(voterStatus, "Commit 失敗，請檢查參數 / 狀態", true);
  }
};

// Voter：Reveal Vote
revealBtn.onclick = async () => {
  if (!votingContract) {
    setStatus(voterStatus, "請先選擇 Voting 合約", true);
    return;
  }
  const indexStr = revealCandidateIndexInput.value;
  const salt = revealSaltInput.value.trim();
  if (!indexStr || !salt) {
    setStatus(
      voterStatus,
      "請輸入 candidateIndex 與 salt（需與 Commit 相同）",
      true
    );
    return;
  }
  try {
    const index = BigInt(indexStr);
    const fullSalt = ethers.zeroPadValue(ethers.toUtf8Bytes(salt), 32);
    setStatus(voterStatus, "送出 Reveal 交易中...");
    const tx = await votingContract.API0_revealVote(index, fullSalt);
    await tx.wait();
	await refreshCandidates();
    setStatus(voterStatus, "✅ Vote revealed!", false);
  } catch (err) {
    console.error(err);
    setStatus(voterStatus, "Reveal 失敗，請檢查是否已 Commit / 時間階段", true);
  }
};
