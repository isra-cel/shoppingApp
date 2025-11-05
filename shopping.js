let total = 0 

function addItem()
{
    let item = document.getElementById("itemName").value 
    let price = document.getElementById("itemPrice").value
    let message = document.getElementById("message")
    let cartList = document.getElementById("cartList")

    if (item === "" || price === "")
    {
        message.textContent="Please enter Item and Price"
        return
    }

    message.textContent=""
     


    let list = document.createElement("li")
    list.innerHTML=`${item} - $${parseFloat(price)}
    <button onclick="deleteButton(this,${price})">Delete</button>`
    cartList.appendChild(list)
    total += parseFloat(price)
    document.getElementById("totalPrice").textContent=total.toFixed(2)

   document.getElementById("itemName").value=""
   document.getElementById("itemPrice").value=""

}

function deleteButton(button,price)
{
   let list = button.parentElement
   list.remove()

   total -= parseFloat(price)
   document.getElementById("totalPrice").textContent=total.toFixed(2)   
}

function discount()
{
    
    let code = document.getElementById("discountCode").value

   
    

    if (code !== "SAVE10")
    {
        document.getElementById("discountMessage").textContent="Invalid code"
        return
    }

    else 
    {
        document.getElementById("discountMessage").textContent="10% discount applied"
         let discount = total * 0.1 
         let discountPrice = total - discount
         document.getElementById("totalPrice").textContent=discountPrice
    }
}
