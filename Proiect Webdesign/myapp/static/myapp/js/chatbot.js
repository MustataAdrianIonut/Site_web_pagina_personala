let questions = [
    {
        question: "Do you feel happy?",
        options: {
            a: "Yes",
            b: "No"
        },
    correctAnswer: ["a"],
    correctResponse: "Super!",
    incorrectResponse: "I am sorry!"
    },
    {
        question: "How was your day today?",
        options: {
            a: "It was great",
            b: "Could have been worse",
            c: "Long hard day of work",
            d: "Didn't really do much today"
        },
    correctAnswer: ["a","b"],
    correctResponse: "Glad to hear that",
    incorrectResponse: "Tomorrow will be better"
    },
    {
        question: "Are you a bot?",
        options:{                       
            a: "Yes, I am",
            b: "No, I'm not"
        },
    correctAnswer: ["b"],
    correctResponse:"You passed",
    incorrectResponse:"Thanks for being honest at least"
    },
    {
        question: "How old are you?",
        options:{
            a: "Under 18",
            b: "Over 18"
        },
    correctAnswer:["a"],
    correctResponse:"Good for you",
    incorrectResponse:"Not old enough"
    },
    ];
    let currentQuestionIndex = 0;
    let chatContainer = document.getElementById("chat-container");
    let chatForm = document.getElementById("chat-form");
    let userInput = document.getElementById("user-input");
    displayQuestion();
    function displayQuestion() {
        let currentQuestion = questions[currentQuestionIndex];
        let optionsHTML = Object.keys(currentQuestion.options).map(key => `${key}. 
        ${currentQuestion.options[key]}`).join(' '); // semnul de $ foloseste valoarea, ca un pointer
        let botResponse = document.createElement("div");//creaza un nou div
        botResponse.classList.add("message");//il baga intr o clasa
        botResponse.innerHTML = `<strong>Bot:</strong> ${currentQuestion.question} 
        ${optionsHTML}`;
        chatContainer.appendChild(botResponse);//adauga la chatcontainer acest botresponse
    }
    function scrollChatContainerToBottom() {
        let chatContainer = document.getElementById("chat-container");
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
    chatForm.addEventListener("submit", function(event) { //se executa si functia la fiecare "submit" apasat
        event.preventDefault();//asa nu trb sa dai refresh dupa fiecare raspuns
        let userResponse = userInput.value.toLowerCase();
        let userMessage = document.createElement("div");
        userMessage.classList.add("message");
        userMessage.innerHTML = `<strong>You:</strong> ${userResponse}`;
        chatContainer.appendChild(userMessage);
        let currentQuestion = questions[currentQuestionIndex];
        let botResponse = document.createElement("div");
        botResponse.classList.add("message");
        botResponse.innerHTML = `<strong>Bot:</strong> `;
        if (currentQuestion.correctAnswer.includes(userResponse)) {
            botResponse.innerHTML += currentQuestion.correctResponse;
        } else {
            botResponse.innerHTML += currentQuestion.incorrectResponse;
        }
        chatContainer.appendChild(botResponse);
        currentQuestionIndex = (currentQuestionIndex + 1) % questions.length;
        userInput.value = "";
        displayQuestion();
        scrollChatContainerToBottom();
    });