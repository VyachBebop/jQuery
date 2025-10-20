$("#generate-button").click(function() {

    // Count
    let passLength = $(".char-tags").val();
    // console.log(passLength);


    const isNumeric = $("#checkbox-numeric").is(":checked");
    const isUppercase = $("#checkbox-uppercase").is(":checked");
    const isLowercase = $("#checkbox-lowercase").is(":checked");
    
    
    let allSymbol = [];
    let password = ''; 

    if (isNumeric) 
        allSymbol = allSymbol.concat(["0","1","2","3","4","5","6","7","8","9"]);
    if (isUppercase) 
        allSymbol = allSymbol.concat(["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"])
    if (isLowercase) 
         allSymbol = allSymbol.concat(["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"])
    if (allSymbol.length == 0) {
        alert("Nothing selected😞");
        return; 
    }

    for (let i = 0; i < passLength; i++) {
        const randomIndex = Math.floor(Math.random() * allSymbol.length);
        password += allSymbol[randomIndex];
    }

    $(".result-tags").val(password)
});


