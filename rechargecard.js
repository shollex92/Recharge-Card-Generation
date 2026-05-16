let cardArr = [];
let randomNumber;  //global scope
    

function generatePin(){
    randomNumber = Math.floor(Math.random() * 5546473737) +1;
    codeInput.value = randomNumber;
};

function save(){
    codeInput.value = '';
    let user = {
        network:network.value,
        amount: amount.value,
        pin: '',
        status: 'Unused',
        dateCreated: new Date().toLocaleDateString(),
        dateUsed: 'Not yet used',
    };
    if(network.value === "MTN"){
        user.pin = `*555*${randomNumber}#`
    }else if(network.value === "GLO"){
        user.pin = `*777*${randomNumber}#`
    }else if(network.value === "AIRTEL"){
        user.pin = `*123*${randomNumber}#`
    }else if(network.value === "9MOBILE"){
        user.pin = `*999*${randomNumber}#`
    }else{
        alert('invalid network selected')
    }

    console.log(user.pin);
    console.log(user);


    cardArr.push(user);
    console.log(cardArr);

    updateUI();
    
};

function updateUI(){
    let tableBody = document.getElementById('tableBody');

    tableBody.innerHTML = '';

    cardArr.forEach((items, index)=>{
        tableBody.innerHTML += `
            <tr>
                <th scope = row>${index + 1}</th>
                <td>${items.network}</td>
                <td>${items.amount}</td>
                <td>${items.pin}</td>
                <td>${items.status}</td>
                <td>${items.dateCreated}</td>
                <td>${items.dateUsed}</td>
                <td><button onclick="del(${index})">Delete</button></td>
            </tr>
        `
    })

    // for(let i = 0; i < cardArr.length; i++){
    //     tableBody.innerHTML += `
    //         <tr>
            
    //             <th scope= row>${i + 1}</th>
    //             <td>${cardArr[i].network}</td>
    //             <td>${cardArr[i].amount}</td>
    //             <td>${cardArr[i].pin}</td>
    //             <td>${cardArr[i].status}</td>
    //             <td>${cardArr[i].dateCreated}</td>
    //             <td>${cardArr[i].dateUsed}</td>
    //             <td><button>delete</button></td>
    //         </tr>        
    //     `
    // }
    
};

function del(params){
    cardArr.splice(params, 1);
    updateUI();
};


function recharge(){
    let pinInput = document.getElementById('pin').value;
    let index = cardArr.findIndex((item)=> item.pin === pinInput.trim());
    if(index !== -1){
        let today = new Date().toLocaleDateString();
        cardArr[index].status = 'used';
        cardArr[index].dateUsed = today;
        alert('Recharge successful!');
        updateUI();
    }else{
        alert('pin not found')
    }
    updateUI();
}