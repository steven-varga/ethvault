async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with:", deployer.address);

  // 1. Deploy DepositETH
  const DETH = await ethers.getContractFactory("DepositETH");
  const deth = await DETH.deploy();
  await deth.waitForDeployment();
  const dethAddr = await deth.getAddress();
  console.log("DepositETH deployed to:", dethAddr);

  // 2. Deploy StakedETH with DepositETH address
  const SETH = await ethers.getContractFactory("StakedETH");
  const seth = await SETH.deploy(dethAddr);
  await seth.waitForDeployment();
  const sethAddr = await seth.getAddress();
  console.log("StakedETH deployed to:", sethAddr);

  // 3. Deploy StakingDashboard with (sETH, dETH)
  const Dashboard = await ethers.getContractFactory("StakingDashboard");
  const dashboard = await Dashboard.deploy(sethAddr, dethAddr);
  await dashboard.waitForDeployment();
  const dashboardAddr = await dashboard.getAddress();
  console.log("StakingDashboard deployed to:", dashboardAddr);

  // 4. (Optional) Deploy Governance with sETH
  const Gov = await ethers.getContractFactory("Governance");
  const gov = await Gov.deploy(sethAddr);
  await gov.waitForDeployment();
  const govAddr = await gov.getAddress();
  console.log("Governance deployed to:", govAddr);

  // 📦 Print out .env block
  console.log("\n========================================");
  console.log("Add the following to your .env file:");
  console.log(`RPC_URL=http://127.0.0.1:8545`);
  console.log(`DEPOSIT_ETH_ADDRESS=${dethAddr}`);
  console.log(`STAKED_ETH_ADDRESS=${sethAddr}`);
  console.log(`STAKING_DASHBOARD_ADDRESS=${dashboardAddr}`);
  console.log(`GOVERNANCE_ADDRESS=${govAddr}`);
  console.log("========================================\n");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
