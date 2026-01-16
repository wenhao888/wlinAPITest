# 🛕 GoldenCity – Developer Assessment

GoldenCity is a next-generation **real estate investment platform** that merges traditional property investing with **cryptocurrency-based transactions**. The platform is built using **React** and **Tailwind CSS**, with architectural concepts inspired by Arrived.com and enhanced with blockchain functionality.

This repository is part of the **GoldenCity Developer Evaluation**, designed to assess your ability to integrate Web3, backend API logic, and smart contract data retrieval.

## 🚀 Overview

GoldenCity introduces blockchain capabilities to a modern property-investment interface. Candidates will work with a simplified environment to demonstrate practical development skills in:

* Node.js / Express API development
* Smart contract interaction using Web3 or Ethers.js
* Clean code structure and debugging
* Understanding of full-stack Web3 workflows

## 🔑 Key Features

* **Cryptocurrency-enabled property transactions**
* **Responsive UI** built with React + Tailwind CSS
* **SEO-optimized architecture**
* **Real-time market data integration**
* **Interactive 3D property previews**
* **Smart contract connectivity** for secure blockchain operations

## 🛠️ Installation & Setup

Clone the repository and install dependencies:

```bash
npm install
```

Run the development environment locally:

```bash
npm start
```

## 🧪 Blockchain Developer Challenge

### **Task: Add a New API Endpoint to Fetch Smart Contract Data**

You are required to extend the backend located at:

```
/contracts/server.js
```

### **Objective**

Create a new API endpoint that retrieves data from a **public or pre-deployed smart contract** (Ethereum, Polygon, BNB Chain, etc.). The goal is to demonstrate blockchain integration capability.

### **Requirements**

* **API Name:** `[YourName]ApiTest`
  (Example: `DavidApiTest`, `MariaApiTest`, etc.)
* Use **Web3.js or Ethers.js** for blockchain interaction
* The API must:

  1. Connect to any public RPC network
  2. Fetch **any valid piece of smart contract data**
  3. Return the result through the API
  4. Log the retrieved data to the console
* **No frontend code is required**
  This test focuses on backend + Web3 skills.

### ✔️ Expected Output

* A working endpoint accessible via HTTP (GET / POST)
* Console log demonstrating successful blockchain data retrieval
* Clean, readable code following best practices

## 🤝 Contributing / Submission Instructions

1. Complete the required challenge in your fork or local copy
2. Push the final work to a **public GitHub repository**
3. Submit:

   * Your **repository URL**
   * A **short loom video (screen recording)** demonstrating:

     * Running the project
     * Calling your new API endpoint
     * Seeing the blockchain data logged in the console

## ⏱ Submission Note

All candidates must complete the assessment within **24 hours** and submit their deliverables including the **video demonstration**.
