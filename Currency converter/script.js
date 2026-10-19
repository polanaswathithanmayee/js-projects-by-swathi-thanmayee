const amountInput = document.querySelector("#amount");
const fromSelect = document.querySelector("#from-country");
const toSelect = document.querySelector("#to-country");
const convertBtn = document.querySelector("#convert-btn");
const result = document.querySelector("#result");
const error = document.querySelector("#error");

let getCountries = async() => {
    try{
        let countriesList = await fetch('https://api.restcountries.com/countries/v5?response_fields=names.common,currencies,flag.emoji&limit=100',
        { headers: { 'Authorization': 'Bearer rc_live_24d74c41b1ca4c7ba6e49b29c0ac2087' } });

        if(!countriesList.ok) console.log("Network result is not ok");
        
        let result = await countriesList.json();
        
        result.data.objects.forEach(country => {

            if(!country.currencies || country.currencies.length ===0 ) return;

            let newOption1 = document.createElement('option');
            newOption1.value = country.currencies[0].code;
            newOption1.textContent = `${country.names.common} (${country.currencies[0].code})`;
            fromSelect.appendChild(newOption1);

            let newOption2 = document.createElement('option');
            newOption2.value = country.currencies[0].code;
            newOption2.textContent = `${country.names.common} (${country.currencies[0].code})`;
            toSelect.appendChild(newOption2);
        })
        
    }
    catch(err){
        error.style.display = "block";
        error.textContent = "Failed to fetch country data.";
        console.error(err);
    }
}
getCountries(); 

convertBtn.addEventListener('click',()=>{
    const amt = parseFloat(amountInput.value);
    if(isNaN(amt) || amt<0){
        result.textContent = "Please enter a valid amount.";
        error.style.display = "none";
        return;
    }
    convert(amt,fromSelect.value,toSelect.value);
})

let convert = async(amount , from , to) => {
    if(from===to){
        result.textContent = `${amount} ${from} = ${amount} ${to}`;
        return;
    }
    try{
        let response = await fetch(`https://v6.exchangerate-api.com/v6/10cbc2bf20f10bbe4a9f2288/pair/${from}/${to}/${amount}`);
        let data = await response.json();
        //data -> object
        if(data.result !== "success"){
            result.textContent=`API error: ,${data["error-type"]}`;
        }
        result.textContent=`${amount} ${from} = ${data.conversion_result.toFixed(2)} ${to}`;
    }
    catch(error){
        result.textContent = "Something went wrong. Try again.";
        console.error(error);
    }
}



