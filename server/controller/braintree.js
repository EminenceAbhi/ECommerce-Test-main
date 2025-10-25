var braintree = require("braintree");
require("dotenv").config();

// Check if Braintree credentials are available
const hasBraintreeConfig = process.env.BRAINTREE_MERCHANT_ID && 
                          process.env.BRAINTREE_PUBLIC_KEY && 
                          process.env.BRAINTREE_PRIVATE_KEY;

var gateway = null;

if (hasBraintreeConfig) {
  gateway = new braintree.BraintreeGateway({
    environment: braintree.Environment.Sandbox,
    merchantId: process.env.BRAINTREE_MERCHANT_ID,
    publicKey: process.env.BRAINTREE_PUBLIC_KEY,
    privateKey: process.env.BRAINTREE_PRIVATE_KEY,
  });
}

class brainTree {
  ganerateToken(req, res) {
    if (!gateway) {
      return res.status(500).json({
        error: "Braintree is not configured. Please set BRAINTREE_MERCHANT_ID, BRAINTREE_PUBLIC_KEY, and BRAINTREE_PRIVATE_KEY environment variables."
      });
    }
    
    gateway.clientToken.generate({}, (err, response) => {
      if (err) {
        return res.json(err);
      }
      return res.json(response);
    });
  }

  paymentProcess(req, res) {
    if (!gateway) {
      return res.status(500).json({
        error: "Braintree is not configured. Please set BRAINTREE_MERCHANT_ID, BRAINTREE_PUBLIC_KEY, and BRAINTREE_PRIVATE_KEY environment variables."
      });
    }
    
    let { amountTotal, paymentMethod } = req.body;
    gateway.transaction.sale(
      {
        amount: amountTotal,
        paymentMethodNonce: paymentMethod,
        options: {
          submitForSettlement: true,
        },
      },
      (err, result) => {
        if (err) {
          console.error(err);
          return res.json(err);
        }

        if (result.success) {
          console.log("Transaction ID: " + result.transaction.id);
          return res.json(result);
        } else {
          console.error(result.message);
        }
      }
    );
  }
}

const brainTreeController = new brainTree();
module.exports = brainTreeController;
