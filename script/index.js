const loadLessons = () => {
    fetch('https://openapi.programming-hero.com/api/levels/all')  // promise of response
        .then(res => res.json())
        .then(json => displayLessons(json.data))

}

const removeActive =()=>{
    const lessonButtons = document.querySelectorAll('.lesson-btn');
    // console.log(lessonButtons)
    lessonButtons.forEach(btn => btn.classList.remove('active'))
}
const loadLevelWord = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    
    fetch(url)
        .then(res => res.json())
        .then(data => {
            removeActive();
            const clickBtn = document.getElementById(`lesson-btn-${id}`);

            // console.log(clickBtn)
            clickBtn.classList.add('active');jj
        })
}
const disPlayLevelWord = (words) => {
    const wordContainer = document.getElementById('word-container');
    wordContainer.innerHTML = "";
    
    if(words.length ==0){
        wordContainer.innerHTML = `
         <div class=" col-span-full text-center rounded-xl py-6 space-y-6 font-bangla">
                <img class="mx-auto" src="./assets/alert-error.png" alt="">
                <p class="text-lg text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।।</p>
                <h2 class="text-2xl font-medium">নেক্সট Lesson এ যান</h2>
            </div>
        `
        return;
    }

//     {
//     "id": 5,
//     "level": 1,
//     "word": "Eager",
//     "meaning": "আগ্রহী",
//     "pronunciation": "ইগার"
// }

    words.forEach(word => {
        const card = document.createElement('div');
        card.innerHTML = `
            <div class="bg-white rounded-xl shadow text-center py-10 px-5 space-y-4">
                <h2 class="font-bold text-2xl">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
                <p class="font-semibold text-md">Meaning/Pronunciation</p>
                <div class="font-medium font-bangla">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"}/ ${word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যায়নি" }"</div>
                <div class="flex justify-between items-center">
                    <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
                    <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>

                </div>
            </div>
    `
        wordContainer.append(card)
    });




}

const displayLessons = (lessons) => {
    //   1. get the container and make empty
    const levelContainer = document.getElementById('level-container')
    levelContainer.innerHTML = "";

    // 2. get the elements
    for (let lesson of lessons) {
        console.log(lesson)
        // 3. create the elements
        const btnDiv = document.createElement('div');

        btnDiv.innerHTML = `
  <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-primary btn-outline lesson-btn">
   <i class="fa-solid fa-book-open"></i>Lesson- ${lesson.level_no}
   </button>
`

        // 4. append kore dao

        levelContainer.append(btnDiv)

    }

}
loadLessons()