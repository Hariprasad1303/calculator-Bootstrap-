//display content
function displayContent(content){
result.value+=content;
}

//function for evaluating results
function calcRes(){
    result.value=eval(result.value);
}
function clr(){
    result.value="";
}