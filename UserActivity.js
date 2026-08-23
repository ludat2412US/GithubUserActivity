let userName = process.argv[2];
let API = `https://api.github.com/users/${userName}/events`;

let getUserActivity = (async () => {
    try {
        let response = await fetch(API);
        if (!response.ok || userName === undefined) throw new Error("Không tìm thấy user!!!")

        let userEvents = await response.json();
        
        console.log(userEvents.filter((action) => {
            return action.type === "IssueCommentEvent";
        }).length);
        
    }
    catch (err) {
        console.log(err);
    }
})()