require("dotenv").config({ path: __dirname + "/../.env" });
const { ethers } = require("ethers");
const stakingDashboardAbi = require("../../lib/abis/stakingDashboard.json");

console.log("RPC_URL:", process.env.RPC_URL);
console.log("STAKING_DASHBOARD_ADDRESS:", process.env.STAKING_DASHBOARD_ADDRESS);


exports.getStakingOverview = async (req, res) => {
  try {
    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
    const contract = new ethers.Contract(
      process.env.STAKING_DASHBOARD_ADDRESS,
      stakingDashboardAbi,
      provider
    );

    const stats = await contract.getStakingOverview();
    console.log("Staking Overview:", stats);

    res.json({
      totalETHDeposited: stats[0].toString(),
      totalETHStaked: stats[1].toString(),
      totalStakers: stats[2].toString(),
      averageStakeAmount: stats[3].toString()
    });
  } catch (err) {
    console.error("Error in getStakingOverview:", err);
    res.status(500).json({ error: err.message });
  }
};

// fake it for now... 
if (require.main === module) {
  exports.getStakingOverview({}, {
    json: (data) => {
      console.log("API Output:", data);
    },
    status: () => ({ json: console.error })
  });
}

/*
# setup:
npm install dotenv --save
npm install --save-dev hardhat@^2.26.0
npm install --save-dev @nomicfoundation/hardhat-toolbox
npm install --save-dev @openzeppelin/contracts@=5.0.0

npx hardhat node
npx hardhat run scripts/deploy.js --network localhost  # deploy contracts to local fork, add values .env
node backend/controllers/StevenVargaApitest.js         # invoke contract expecting zeroes
npx hardhat run scripts/seed.js --network localhost    # load some initial deposits
node backend/controllers/StevenVargaApitest.js         # invoke contract, 
*/


