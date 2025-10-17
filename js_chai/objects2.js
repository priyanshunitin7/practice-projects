//const tinderuser = new Object()

const tinderuser = {}
tinderuser.id = "123wer"
tinderuser.name = "priya"
tinderuser.isloggedin = false

//console.log(tinderuser);

const regualrUser = {
    email: "somepne@gmail.com",
    fullname: {
        userFullname: {
            firstname: "pillu",
            lastname: "devi"
        }
    }
}
console.log(regualrUser.fullname.userFullname.lastname);
