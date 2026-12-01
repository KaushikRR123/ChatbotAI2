
// ==========================================
// SCHOENEN DIS LLP - RULE BASED CHATBOT
// No API key | No Gemini | No Ollama
// ==========================================

// Company information
const company = {
    name: "Schoenen DIS LLP",

    about:
        "We are a dedicated digital solutions company committed to helping businesses grow and succeed in the modern digital world. We focus on quality, innovation and customer satisfaction.",

    location:
        "Veapamoodu Junction, Nagercoil - 629001",

    phone:
        "9489142927",

    services: [
        "Web Development",
        "Software Development",
        "Search Engine Optimization (SEO)",
        "Social Media Marketing",
        "Digital Services",
        "E-Commerce and Automation"
    ],

    internships: [
        "Digital Marketing and SEO Internship",
        "Web Development and Software Internship",
        "AI Internship",
        "Cybersecurity Internship",
        "Data Science Internship",
        "HR Internship"
    ]
};


// ==========================================
// QUESTION AND ANSWER RULES
// ==========================================

function getBotResponse(message) {

    const question = message
        .toLowerCase()
        .replace(/[^\w\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    // Greeting
    if (
        /\b(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(question)
    ) {
        return "Hello! Welcome to Schoenen DIS LLP. How can I help you today?";
    }

    // Company name
    if (
        question.includes("company name") ||
        question.includes("your name") ||
        question.includes("who are you")
    ) {
        return `We are ${company.name}, a digital solutions company.`;
    }

    // About company
    if (
        question.includes("about") ||
        question.includes("company information") ||
        question.includes("what do you do")
    ) {
        return company.about;
    }

    // Services list
    if (
        question.includes("service") ||
        question.includes("services") ||
        question.includes("what do you offer")
    ) {
        return "We provide the following services:\n\n" +
            company.services.map((service, index) =>
                `${index + 1}. ${service}`
            ).join("\n");
    }

    // Web development
    if (
        question.includes("web development") ||
        question.includes("website development") ||
        question.includes("website")
    ) {
        return "Our Web Development service focuses on creating modern, responsive and high-performance websites.";
    }

    // Software development
    if (
        question.includes("software") ||
        question.includes("application development")
    ) {
        return "We build powerful and scalable software solutions tailored to business requirements.";
    }

    // SEO
    if (
        question.includes("seo") ||
        question.includes("search engine")
    ) {
        return "Our SEO service helps websites rank higher on search engines like Google and attract more organic traffic.";
    }

    // Social media
    if (
        question.includes("social media") ||
        question.includes("facebook") ||
        question.includes("instagram") ||
        question.includes("marketing")
    ) {
        return "We help businesses connect with their audiences and grow their brands through social media marketing.";
    }

    // E-commerce and automation
    if (
        question.includes("ecommerce") ||
        question.includes("e commerce") ||
        question.includes("automation") ||
        question.includes("erp")
    ) {
        return "We provide e-commerce, ERP and automation solutions to support online sales, business management and workflow efficiency.";
    }

    // Internships
    if (
        question.includes("internship") ||
        question.includes("internships") ||
        question.includes("career") ||
        question.includes("job") ||
        question.includes("vacancy")
    ) {
        return "Our listed internship opportunities are:\n\n" +
            company.internships.map((internship, index) =>
                `${index + 1}. ${internship}`
            ).join("\n") +
            "\n\nPlease contact the company for more information.";
    }

    // AI internship
    if (
        question.includes("ai internship") ||
        question.includes("artificial intelligence")
    ) {
        return "AI Internship is one of our listed internship opportunities. Please contact the company for further details.";
    }

    // Data science internship
    if (
        question.includes("data science") ||
        question.includes("data scientist")
    ) {
        return "Data Science Internship is one of our listed internship opportunities. Please contact the company for further details.";
    }

    // Location
    if (
        question.includes("location") ||
        question.includes("address") ||
        question.includes("where are you") ||
        question.includes("office")
    ) {
        return `Our company is located at ${company.location}.`;
    }

    // Phone number
    if (
        question.includes("phone") ||
        question.includes("mobile") ||
        question.includes("contact number") ||
        question.includes("telephone") ||
        question.includes("call")
    ) {
        return `You can contact Schoenen DIS LLP at ${company.phone}.`;
    }

    // Email
    if (
        question.includes("email") ||
        question.includes("mail id")
    ) {
        return "Our email address is not available in the current company information. Please contact us by phone at 9489142927.";
    }

    // Thank you
    if (
        question.includes("thank") ||
        question.includes("thanks")
    ) {
        return "You're welcome! Thank you for contacting Schoenen DIS LLP.";
    }

    // Goodbye
    if (
        question.includes("bye") ||
        question.includes("goodbye")
    ) {
        return "Thank you for visiting Schoenen DIS LLP. Have a great day!";
    }

    // Default fallback
    return "Sorry, I don't have that information. Please contact Schoenen DIS LLP at 9489142927 for further assistance.";
}


// ==========================================
// CHATBOT USER INTERFACE
// ==========================================

const chatToggle = document.getElementById("chat-toggle");
const chatWindow = document.getElementById("chat-window");
const closeChat = document.getElementById("close-chat");
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatMessages = document.getElementById("chat-messages");
const quickQuestions = document.querySelectorAll(".quick-questions button");


// Open chatbot
chatToggle.addEventListener("click", () => {
    chatWindow.classList.add("active");
    chatWindow.setAttribute("aria-hidden", "false");
    chatToggle.style.display = "none";
    userInput.focus();
});


// Close chatbot
closeChat.addEventListener("click", () => {
    chatWindow.classList.remove("active");
    chatWindow.setAttribute("aria-hidden", "true");
    chatToggle.style.display = "block";
});


// Display a message safely
function addMessage(message, sender) {

    const messageElement = document.createElement("div");

    messageElement.classList.add(
        sender === "user" ? "user-message" : "bot-message"
    );

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// Process a visitor question
function sendMessage(message) {

    const cleanMessage = message.trim();

    if (!cleanMessage) {
        return;
    }

    // Display visitor question
    addMessage(cleanMessage, "user");

    // Get predefined answer
    const botReply = getBotResponse(cleanMessage);

    // Display chatbot response immediately
    addMessage(botReply, "bot");
}


// Submit form
chatForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const message = userInput.value;

    sendMessage(message);

    userInput.value = "";
    userInput.focus();

});


// Quick question buttons
quickQuestions.forEach((button) => {

    button.addEventListener("click", () => {

        const question = button.dataset.question;

        sendMessage(question);

    });

});
