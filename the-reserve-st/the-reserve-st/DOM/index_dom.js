
    const button = document.getElementById('action-btn');
    const heading = document.getElementById('welcome-text')
    const list = document.querySelector("ol")
    const resetButton = document.getElementById('reset-btn')

    

    // Change the colours of the skills to pin
    // list.style.color= "pink";

    // add an action when the button is clicked
    button.addEventListener('click', function(){
        heading.textContent="My Hoobies!";
        heading.style.color = "green";
        list.style.color= "pink"; 
        })

    // to reset the our web page
    resetButton.addEventListener('click', function(){
        heading.textContent = "My favourite things";
        heading.style.color = "";
        list.style.color = "";
    })

    
