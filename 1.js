
document.addEventListener("keyup", function(event) {
    if (event.keyCode === 13) 
        myfunc();
    
});


function myfunc() {

    var getvalue = document.getElementById("test").value ;
    
    if(getvalue){

        var search = "https://" + getvalue + ".com" ;
        window.open(search);            //windows.location.replace(search) to open it in same window

        document.getElementById("test").value = "";

        document.getElementById("close").style.position = "absolute" ;
        document.getElementById("close").style.visibility = "hidden" ;

    }else   
        alert("Error! Nothing to search for!");

}


function fclose() {
    var getvalue = document.getElementById("test").value ;

    if(getvalue)
        document.getElementById("close").style.visibility = "visible" ;

    if(!getvalue)
        document.getElementById("close").style.visibility = "hidden" ;
    
}


function deleted() {
    
    document.getElementById("test").value = "";    
    document.getElementById("close").style.visibility = "hidden" ;
    document.getElementById("test").focus();
}