// Question #2: Fetching User List from Server

// เริ่มเขียนโค้ดตรงนี้
async function fetchUserList() {
  const url = "https://jsonplaceholder.typicode.com/users";

  try {
    const response = await fetch(url);
    const users = await response.json();

    const newUsers = users.map(user => user.name);
    
    console.log(newUsers);

    const longName = newUsers.filter(name => name.length > 17);
    
    console.log(longName);
  } catch (error) {
    console.error("Error fetching users:", error);
  }
}
fetchUserList();