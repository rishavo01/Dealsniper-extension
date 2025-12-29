document.getElementById('checkDeal').addEventListener('click', async () => {
    let resultDiv = document.getElementById('summary');
    let product = await chrome.storage.local.get('currentProduct');

    if (!product.currentProduct) {
        resultDiv.innerText = "No product detected!";
        return;
    }

    resultDiv.innerText = "Checking AI for deals...";

    // Replace YOUR_API_KEY with your OpenAI API key
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer YOUR_API_KEY"
        },
        body: JSON.stringify({
            "model": "gpt-4-mini",
            "messages": [
                {"role": "system", "content": "You are a shopping assistant."},
                {"role": "user", "content": `Suggest cheaper alternatives, coupons, and summarize reviews for: ${product.currentProduct.title}, price: ${product.currentProduct.price}`}
            ]
        })
    });

    const data = await response.json();
    resultDiv.innerText = data.choices[0].message.content;
});
