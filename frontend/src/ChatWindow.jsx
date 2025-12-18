import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { useContext, useState , useEffect} from "react";
import{ MyContext } from "./MyContext.jsx" ; 
import { ScaleLoader } from "react-spinners";
function ChatWindow(){
    
    const{prompt, setPrompt, reply, setReply,currThreadId,setCurrThreadId,prevChats,setPrevChats,setNewChat} = useContext(MyContext);
const [loading, setLoading] = useState(false);
const[isOpen,setIsOpen] = useState(false);


    const getReply = async()=>{
setLoading(true);
setNewChat(false)
       
        const options = {
            method :"POST",
            headers:{
                "content-type":"application/json"
            },
            body:JSON.stringify({
                message:prompt,
                threadId : currThreadId
            })
        };

        try{
const response = await fetch("http://localhost:3000/api/chat",options);
const res = await response.json();

setReply(res.reply)
        }
        catch(err){
console.log(err);
        }
        setLoading(false);
    }


    //append new chats to prev chats
    
useEffect(()=>{
if(prompt && reply ){
    setPrevChats(prevChats =>(
        [...prevChats, {
            role: "user",
            content: prompt
        },{
            role:"assistant",
            content:reply
        }]
    ))
}
setPrompt("");
},[reply])

const handleProfileClick = () =>{
    setIsOpen(!isOpen);
}
    return (
       
        <div className="chatWindow"> 
        
        <div className="navbar">
<span>SigmaGPT <i className="fa-solid fa-chevron-down"></i></span>

<div className="userIconDiv" onClick={handleProfileClick}>
<span className="userIcon"><i className="fa-solid fa-user"></i></span>

</div>

        </div>

        {
            isOpen &&
            <div className="dropDown">
      
            <div className="dropDownItem"> <i class="fa-solid fa-gear"></i>Settings</div>
                  <div className="dropDownItem" > <i class="fa-brands fa-web-awesome"></i> Upgrade plan</div>
            <div className="dropDownItem"> <i class="fa-solid fa-ghost"></i>Logout</div>

      </div>  }
        <Chat></Chat>
        <ScaleLoader color="#fff" loading={loading}></ScaleLoader>
        <div className="chatInput">
<div className="inputbox">

    <input placeholder="Ask anything" 
value={prompt} onChange={(e)=> setPrompt(e.target.value)} onKeyDown={(e)=>e.key==="Enter"?getReply():""} ></input>

<div id="submit" onClick={getReply}>
<i className="fa-solid fa-paper-plane"></i>
</div>

</div>
<p className="info">SigmaGPT can make mistakes. Check important info. See Cookie Preferences.</p>

        </div>
        </div>
      
    )
}

export default ChatWindow;
