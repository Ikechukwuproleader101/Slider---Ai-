{
    function dropDownMenu(){
    const button = document.getElementById('file_btn');
    const dropDown = document.getElementById('file_dropdown');

    button.addEventListener("click", (e)=> {
        e.stopPropagation(); //this prevents document click./  
        
        dropDown.classList.toggle("show");
        if(dropDown.classList.contains("show")){
            dropDown.focus();
        };
        
    });
    button.addEventListener("click", (e)=>{
        e.stopPropagation(); //this prevents clicks inside the menu from closing the menu
        button.focus();//this allows keyboard users to acess the file_icon with tabs
    });

    document.addEventListener("keydown", (e)=>{//this helps keybard users to escape with the esc key
        if(e.key === "Escape"){
            dropDown.classList.remove("show");
            button.focus();
        };
    });

}}
//New line
{

}

