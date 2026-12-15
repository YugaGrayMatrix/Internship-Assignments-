async function fetchData(){
    console.log("Loading data from API...");
    try{
        await new Promise((resolve) => setTimeout(resolve, 2000));
        const response = await fetch("https://api.github.com/users/Yug1020");
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    } finally {
        console.log(" Only signle user found with the username Yug1020");
    }
}

fetchData().then((data) => {console.log(data)}).catch((error) => {console.error(error)});