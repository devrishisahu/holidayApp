
const API_Key = "e9382dfe2338472a9ca67185e9ae5770";

let form = document.querySelector("form");
let input = document.querySelector("input");
let select = document.querySelector("select");
let loading = document.querySelector("#loading");
let eventDate = document.querySelector("#eventDate");
let eventDay = document.querySelector("#eventDay");
let noHoliday = document.querySelector("#noHoliday");
let errorCaught = document.querySelector("#errorCaught");
let result = document.querySelector("#result");

const fetchHoliday = async (e) => {
    e.preventDefault();

    const [year, month, day] = input.value.split("-");


    result.className = " mt-3 py-2 px-5 border-1 border-gray-300 rounded-2xl"
    noHoliday.innerText = ""
    eventDay.innerText = ""
    eventDate.innerText = ""
    results.innerHTML = "";
    loading.innerText = "Loading..."

    try {
        const response = await fetch(
            `https://holidays.abstractapi.com/v1/?api_key=${API_Key}&country=${select.value}&year=${year}&month=${month}&day=${day}`
        );
        const data = await response.json();


        loading.innerText = ""


        if (data.length === 0) {
            
            noHoliday.innerText = " No holidays found on this date. "

        }

        // Log all holidays
        for (let i = 0; i < data.length; i++) {

            const holiday = document.createElement("p");
            holiday.className = "mt-3 py-2 px-5 border-1 border-gray-300 rounded-2xl"
            holiday.textContent = data[i].name;
            results.appendChild(holiday);
            eventDay.innerText = data[0].week_day
            eventDate.innerText = data[0].date

        }

    } catch (error) {

        console.log("errorCaught")
        errorCaught.innerText = "⚠️ Error fetching data. Please try again."
        console.error(error);
    }
};

form.addEventListener("submit", fetchHoliday);
