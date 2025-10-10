// scripts/seed.js
require("dotenv").config({ path: __dirname + "/../backend/.env" });
const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();
  console.log("Using account:", signer.address);

  // Read addresses from .env
  const dethAddr = process.env.DEPOSIT_ETH_ADDRESS;
  const sethAddr = process.env.STAKED_ETH_ADDRESS;
  const dashAddr = process.env.STAKING_DASHBOARD_ADDRESS;

  if (!dethAddr || !sethAddr || !dashAddr) {
    throw new Error("Missing one or more contract addresses in .env");
  }

  console.log("DepositETH:", dethAddr);
  console.log("StakedETH:", sethAddr);
  console.log("StakingDashboard:", dashAddr);

  // Attach contracts
  const DETH = await ethers.getContractAt("DepositETH", dethAddr);
  const SETH = await ethers.getContractAt("StakedETH", sethAddr);
  const Dashboard = await ethers.getContractAt("StakingDashboard", dashAddr);

  // Deposit 9.54 ETH into DepositETH
  const depositTx = await DETH.connect(signer).deposit({
    value: ethers.parseEther("9.54"),
  });
  await depositTx.wait();
  console.log(
    "Deposited 9.54 ETH, dETH balance:",
    (await DETH.balanceOf(signer.address)).toString()
  );

  // Approve StakedETH to use dETH
  const approveTx = await DETH.connect(signer).approve(
    sethAddr,
    ethers.parseEther("9.54")
  );
  await approveTx.wait();
  console.log("Approved 9.54 dETH for staking");

  // Stake into StakedETH
  const stakeTx = await SETH.connect(signer).stake(ethers.parseEther("9.54"));
  await stakeTx.wait();
  console.log(
    "Staked 9.54 dETH, sETH balance:",
    (await SETH.balanceOf(signer.address)).toString()
  );

  // Query dashboard
  const stats = await Dashboard.getStakingOverview();
  console.log("Dashboard overview:");
  console.log("  totalETHDeposited:", stats[0].toString());
  console.log("  totalETHStaked:", stats[1].toString());
  console.log("  totalStakers:", stats[2].toString());
  console.log("  averageStakeAmount:", stats[3].toString());
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
