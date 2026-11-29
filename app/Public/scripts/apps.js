var myVariable ="Welcome to CMP-4011 Web-based Programming"; 
var myVariable ="Welcome to CMP-4011 Web-based Programming Moudle";
console.log(myVariable);


let letVariable ="This is a let variable";
/*let letVariable ="This is a updated let variable";   cannot update a let variable like this*/
letVariable="This is a updated let variable"; /*do this instead*/
console.log(letVariable);

const constVariable ="This is a const variable "; /*this variable cannot be reassigned*/
console.log(constVariable)

for (i=0; i<5; i++){
    console.log(myVariable);   /*5 identical outputs.*/
}

for (i=0; i<5; i++){
    console.log(myVariable + i);   /*5 non-identical outputs.*/
}


/*task 3*/
let myDate = new Date();
let todaysDate = myDate.toDateString();

const paragraph = document.querySelector('.mypara');

if (paragraph) {
    paragraph.innerHTML = 'Today is ' + todaysDate;
    paragraph.classList.add('dateColor');
}
/*task4 */



let newpara = document.createElement('p');


let sectionElement = document.querySelector('section');

if (sectionElement) {
    sectionElement.parentNode.insertBefore(newpara, sectionElement);
    newpara.classList.add('dateColor');
}

let listItem = document.createElement('li');
listItem.textContent = "Helps improve blood circulation";

// adding new element to list using class= list2 and removing 
let listElement = document.querySelector('.list2');

if (listElement) {
    let lastItem = listElement.lastElementChild;

    listElement.insertBefore(listItem, lastItem);

    if (lastItem) {
        listElement.removeChild(lastItem);
    }
}






/* week 5  task 2*/

/*drop down menu*/

let hamburger = document.querySelector('.hamburger');

hamburger.addEventListener('click', function() {
    document.querySelector('nav ul').classList.toggle('shownav');
});



/* Week 5 - Task 4 */

let myForm = document.querySelector('#myForm');
let myName = document.querySelector('#name');
let myEmail = document.querySelector('#email');
let confirmMessage = document.querySelector('.confirmMessage');

if (myForm && myName && myEmail && confirmMessage) {
    myForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const formBody = {
            name: myName.value,
            email: myEmail.value,
            message: message.value
        };

        const requestHeaders = {
            "Content-Type": "application/json"
        };
        fetch("/contact", {
            method: 'POST',
            headers: requestHeaders,
            body: JSON.stringify(formBody)
        })
        .then(response => response.json())
        .then((responseData) => {
            console.log(responseData);

            confirmMessage.textContent = `Hi ${responseData.name}, thank you for your message! We will contact you at ${responseData.email}.`;
        })
        .catch(error => {
            console.error("Error:", error);
        });

        console.log("Form submitted!");

        // confirmMessage.textContent =
        //     `Hi ${myName.value}, your message has been received, we will contact you at ${myEmail.value}`;
    });

}




/*week7 task 2 */


/* Week 7 Task 2 */

/* Week 7 Task 2 */

let scheduleElement = document.querySelector('#schedule');
let localJsonFile = "data.json";

if (scheduleElement) {

    fetch(localJsonFile)
        .then(response => response.json())
        .then(responseData => {

            for (let item of responseData) {

                // Create article
                const schedule = document.createElement('article');

                // Apply services class
                schedule.setAttribute('class', 'services');

                // Append article to schedule section
                sectionElement.appendChild(schedule);

                // Create image
                const imageElement = document.createElement('img');
                imageElement.src = item.imageURL;
                imageElement.alt = item.imageAlt;
                schedule.appendChild(imageElement);

                // Create heading
                const headingElement = document.createElement('h4');
                headingElement.textContent = item.title;
                schedule.appendChild(headingElement);

                // Yoga Style
                const paragraphElement1 = document.createElement('p');
                paragraphElement1.textContent = "Yoga Style: " + item.style;
                schedule.appendChild(paragraphElement1);

                // Time
                const paragraphElement2 = document.createElement('p');
                paragraphElement2.textContent = "Time: " + item.time;
                schedule.appendChild(paragraphElement2);

                // Focus
                const paragraphElement3 = document.createElement('p');
                paragraphElement3.textContent = "Focus: " + item.focus;
                schedule.appendChild(paragraphElement3);

                // Health Benefits
                const paragraphElement4 = document.createElement('p');
                paragraphElement4.textContent = "Health Benefits: " + item.benefits;
                schedule.appendChild(paragraphElement4);

                // Skill Level
                const paragraphElement5 = document.createElement('p');
                paragraphElement5.textContent = "Skill level: " + item.level;
                schedule.appendChild(paragraphElement5);
            }
        })
        .catch(error => console.error("Error fetching JSON data:", error));
}



//week 9 task 3




