type User = {
    id: number
    username: string
    role: "member" | "contributor" | "admin"
}

let nextUserId = 1;
const users: User[] = [
    { id: nextUserId++, username: "john_doe", role: "member" },
    { id: nextUserId++, username: "jane_smith", role: "contributor" },
];

function updateUser(id: number, updates: Partial<User>) {
    // Find the user in the array by the id
    const userById = users.find((user) => user.id === id)
    if (!userById) {
        console.error('User Not Found')
        return
    }
    // Use Object.assign to update the found user in place.
    Object.assign(userById, updates)
    // Check MDN if you need help with using Object.assign
}

// Example updates:
updateUser(1, { username: "new_john_doe" });
updateUser(4, { role: "contributor" });


function addNewUser(newUser: Omit<User, 'id'>): User {
    // Create a new variable called `user`, add an `id` property to it
    // and spread in all the properties of the `newUser` object. Think
    // about how you should set the type for this `user` object.
    const user: User = {id: nextUserId++, ...newUser}

    // Push the new object to the `users` array, and return the object
    // from the function at the end
    users.push(user)
    return user
}

// example usage:
addNewUser({ username: "joe_schmoe", role: "member" })



console.log(users)