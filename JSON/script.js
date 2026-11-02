/* use the fetch method to retrieve the data from the json file */

fetch("https://jsonplaceholder.typicode.com/users") //("student.json") for local json file or url
.then(response=>response.json())
.then(data => {
    /* retrieve the ul id */
    const list = document.getElementById("studentList");
    /* use for each loop to loop through each student data */
    data.forEach(student => {
        /* create a li item */
       const item = document.createElement("li");
       /* add the content of json file to the 'item' var */

       item.textContent = student.name + "-" +student.email+ "-" +student.age;

       /* add this item tot he list using appendChild method */
       list.appendChild(item);

    });
})