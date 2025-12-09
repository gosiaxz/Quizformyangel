document.addEventListener('DOMContentLoaded', () => {
    let currentQuestion = 0;
    let score = 0;
    let timer;
    const TIME_LIMIT = 30;

    const questions = [
        { text: "Who is the best boyfriend in the entire universe?", options: ["A. Some random guy 👦", "B. Mushroom and Gengar 🍄👻", "C. You, obviously 💗🙈", "D. Shible 🦁"], correct: ["C"], correctMsg: "Correct! My favorite baby!💗", incorrectMsgs: { default: "babe that’s incorrect 🥺, try again" } },
        { text: "Who steals my heart every single day since 11.12.2022?", options: ["A. You 🙈", "B. Also you 🙈🩷", "C. Even more you 🙈❤️💋", "D. Gengar, but only sometimes 👻😈"], correct: ["A","B","C"], correctMsg: "yess, YOU are the only correct answer 💗", incorrectMsgs: { "D": "Whatttt 🤯 Of course only you!! I love you only!!" } },
        { text: "What do we say instead of bad words?", options: ["A. Mushroom 🍄", "B. What a potato head 🥔", "C. Gengar 👻", "D. Fugga 🍄"], correct: ["A","C","D"], correctMsg: "You’re so cute when you say this haha", incorrectMsgs: { "B": "Hmm… i dont remember that🙈" } },
        { text: "Who is responsible for every single thing that goes wrong in this world?", options: ["A. Gengar", "B. Gengar in a skirt", "C. Gengar again", "D. Potato Gengar"], correct: ["A","B","C","D"], correctMsg: "Yeah, so naughty 🙈😈" },
        { text: "What’s our favorite way to spend time together?", options: ["A. Playing Identity V 🩷", "B. Chatting 🙈❤️", "C. Working out together 💪", "D. Remembering sweet moments", "E. All answers are correct 👍"], correct: ["A","B","C","D","E"], correctMsg: "I love spending time with you cupcake!🙈🧁" },
        { text: "What emoji we use the MOST often?", options: ["A. Mushroom emoji🍄", "B. Potato emoji 🥔", "C. Heart emoji ❤️", "D. Monkey emoji 🙈"], correct: ["C","D"], correctMsg: "haha yess, good answer!❤️🙈", incorrectMsgs: { default: "Yes we do send them but not the most often🙈" } },
        { text: "What do we always do before sleeping?", options: ["A. Fight Gengar 💪", "B. Make good night letters ❤️💤", "C. Count pancakes 🥞", "D. Draw potatoes 🥔"], correct: ["B"], correctMsg: "I love them, you make the cutest ones🌙💞", incorrectMsgs: { default: "haha, always? Are you sure? 🙈" } },
        { text: "How much do I love you?", options: ["A. Like from the Earth to the Heaven, endlessly always and forever 😊❤️", "B. Like a thousand pancakes and a milion candies 🧁😍", "C. Like infinity raised to the chocolate power ♾️🍫", "D. All of the above 🍒"], correct: ["A","B","C","D"], correctMsg: "I love you more than you can imagine and always🥞❤️💗" },
        { text: "What do I often say about my cute boyfriend?", options: ["A. mash’allah you are so cuteee ❤️😍", "B. You are so hot and sexy 😍🔥", "C. Sweet loving room addict 🙈", "D. All of of the above 🧁"], correct: ["A","B","C","D"], correctMsg: "YOU ARE SO ADORABLE 🙈🙈💗" },
        { text: "When did you say “I love you as a friend but maybe a little bit more”?", options: ["A. 19.06.2022 ❤️", "B. 18.10.2022 ❤️", "C. 11.12.2022 ❤️", "D. On the holy Pancake Day 🥞"], correct: ["B"], correctMsg: "Yesss, that was so cute i was speachless 🙈", incorrectMsgs: { "A": "Haha cutie we just started texting at that time🙈", "C": "we were already sooo in love with each otherrr at that time, it wasnt first i love you!🙈", "D": "well… interesting answer haha🙈🥞" } },
        { text: "Which answer IS TRUE?", options: ["A. Prince has no legs 🤯", "B. Gengar is the correct answer to everything 👻😎", "C. Osama is the bestest and most amazing boyfriend ever 😊❤️", "D. Rainbow has 8 colors 🌈"], correct: ["C"], correctMsg: "I love you sooo much amazing boy!!!❤️", incorrectMsgs: { default: "I don’t think it is true🙈" } },
        { text: "What is my favorite place in the whole world?", options: ["A. In your arms 🙈", "B. Wherever you are 🙈", "C. Habibi chestie 🙈❤️😍", "D. All answers 🩷"], correct: ["A","B","C","D"], correctMsg: "Awwww come here I wanna hug you😍🙈" },
        { text: "What do we do when something goes wrong?", options: ["A. Blame Gengar 😈", "B. Blame Gengar again 😈", "C. Maybe blame Gengar one more time 😈", "D. All of the above 👻"], correct: ["A","B","C","D"], correctMsg: "GENGAR SUPREMACY!!! 👻💜" },
        { text: "Which moment was sweet like honey?", options: ["A. Our first conversation on 19.06.2022 🙈", "B. The first “I love you” 😍🩷", "C. Becoming a couple on 11.12.2022 🙈", "D. Every sigle moment with you 😊❤️"], correct: ["A","B","C","D"], correctMsg: "I love every single moment I get to spend with you❤️🥺💓" },
        { text: "What I love the most about habibi?", options: ["A. your charming smile and eyes 😊", "B. your sweet warm kisses ❤️💋", "C. your personality and voice🩷", "D. I love everything about you 💗"], correct: ["A","B","C","D"], correctMsg: "I love you always no mather what🙈❤️🩷💋" }
    ];

    const finalMessage = `My cutie pie ♥ Thank you for completing this whole sweet, genagar, mushrom and love-filled quiz ❤️ I hope you had fun and saw how much your girl appreciates you! Thank you for being here with me every single dayy since first ever message on discord ♥ until now ♥ Thank you for every “I love you” since 18.10.2022 💕Thank you for becoming mine foreverrr on 11.12.2022 ❤️ Thank you for everything you do for me cutie ♥ You are the most important person in my whole world, my number oneee ♥ My comfort, my happiness, my favorite little angel, my meal 💕I love you endlessly, infinitely and much more you can imagineee!! ♥ Happy aniversarry ❤️ I love being with youuuuu♥`;

    function startTimer() {
        let timeLeft = TIME_LIMIT;
        document.getElementById('time-left').textContent = timeLeft;
        timer = setInterval(() => {
            timeLeft--;
            document.getElementById('time-left').textContent = timeLeft;
            if (timeLeft <= 0) {
                clearInterval(timer);
                showFeedback("Time's up! Try again ♥", false);
            }
        }, 1000);
    }

    function stopTimer() { clearInterval(timer); }

    function showQuestion() {
        if (currentQuestion >= questions.length) { showResult(); return; }
        stopTimer(); startTimer();
        const q = questions[currentQuestion];
        document.getElementById('question').innerHTML = `<strong>${currentQuestion + 1}.</strong> ${q.text}`;
        const optionsDiv = document.getElementById('options');
        optionsDiv.innerHTML = '';
        q.options.forEach(opt => {
            const div = document.createElement('div');
            div.className = 'option';
            div.innerHTML = opt;
            div.onclick = () => selectAnswer(opt.charAt(0));
            optionsDiv.appendChild(div);
        });
    }

    function selectAnswer(chosen) {
        stopTimer();
        const q = questions[currentQuestion];
        const isCorrect = q.correct.includes(chosen);
        const msg = isCorrect 
            ? q.correctMsg 
            : (q.incorrectMsgs?.[chosen] || q.incorrectMsgs?.default || "Wrong answer, try again ♥");

        if (isCorrect) score++;

        showFeedback(msg, isCorrect);
    }

    function showFeedback(text, isCorrect) {
        document.getElementById('modal-text').innerHTML = text;
        document.getElementById('modal-ok').style.display = isCorrect ? 'inline-block' : 'none';
        document.getElementById('modal-try-again').style.display = isCorrect ? 'none' : 'inline-block';
        document.getElementById('modal').style.display = 'flex';
    }

    function hideModal() {
        document.getElementById('modal').style.display = 'none';
    }

    document.getElementById('modal-ok').onclick = () => {
        hideModal();
        currentQuestion++;
        showQuestion();
    };

    document.getElementById('modal-try-again').onclick = () => {
        hideModal();
        startTimer(); // restart timer for the same question
    };

    function showResult() {
        stopTimer();
        document.getElementById('quiz').innerHTML = `
            <h1>Quiz Completed! ♥</h1>
            <p style="font-size:2.4em; text-align:center; color:#800080;">Your score: ${score} / ${questions.length} ♥</p>
            <div style="display:flex; justify-content:center; margin:30px 0;">
                <img src="zdjecie2.png" alt="Our love" style="max-width:90%; max-height:70vh; border-radius:30px; border:6px solid #FFB6C1; box-shadow:0 15px 35px rgba(0,0,0,0.4);">
            </div>
            <p style="font-size:1.5em; line-height:2; text-align:center; color:#800080; padding:20px;">${finalMessage}</p>
        `;
    }

    showQuestion();
});