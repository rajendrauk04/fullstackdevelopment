import { useState } from 'react';
import './App.css';

function App() {

  const [messages, setMessages] = useState([
    { id: 1245674, msg: "Hello Riya", type: "sender" },
    { id: 5678876, msg: "Hello Mohit", type: "receiver" },
    { id: 5678800, msg: "Good Evening", type: "receiver" },
    { id: 1787674, msg: "Very Good Evening.... How are u?", type: "sender" },
  ]);
  const [newMessage, setNewMessage] = useState({
    id: "",
    msg: "",
    type: "receiver"
  });

  const handleMessageChange = (e) => {
    const msg = {
      id: Math.floor(Date.now() / 10000),
      msg: e.target.value,
      type: "receiver"
    };
    setNewMessage(msg);
  }


  const sendMessageToAI = async (message) => {
    try {
      const res = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Authorization": "Bearer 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",
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model: "meta-llama/llama-3-8b-instruct:free",
            messages: [
              { role: "user", content: message }
            ]
          })
        }
      );

      const data = await res.json();
      return data.choices?.[0]?.message?.content || "No reply";
    } catch (err) {
      return "AI not responding";
    }
  };



  const handleMsgSend = async () => {
    if (!newMessage.msg.trim()) return;
    // Add user message
    const userMsg = newMessage;
    setMessages((prev) => [...prev, userMsg]);

    setNewMessage({
      id: "",
      msg: "",
      type: "receiver"
    });

    // CAll AI
    const aiReply = await sendMessageToAI(userMsg.msg);

    // Add AI Message
    const aiMsg = {
      id: Math.floor(Date.now() / 10000),
      msg: aiReply,
      type: "sender",
    }
  }


  return (
    <>
      <div className="container-fluid">
        <div className="row g-0">
          <div className="col-lg-3 left_sidebar">
            <div className="profile"></div>
            <div className="contacts">
              <ol class="list-group">
                <li class="list-group-item d-flex justify-content-between align-items-start">
                  <img src="https://pbs.twimg.com/profile_images/864104988146114560/MSWTWwno.jpg" className='profile-photo' alt="profile" height={'50'} />
                  <div class="ms-2 me-auto">
                    <div class="fw-bold">Riya Sati</div>
                    Hello! Riya How are you?
                  </div>
                  <span class="badge text-bg-primary rounded-pill">14</span>
                </li>
                <li class="list-group-item d-flex justify-content-between align-items-start">
                  <img src="https://pbs.twimg.com/profile_images/864104988146114560/MSWTWwno.jpg" className='profile-photo' alt="profile" height={'50'} />
                  <div class="ms-2 me-auto">
                    <div class="fw-bold">Riya Sati</div>
                    Hello! Riya How are you?
                  </div>
                  <span class="badge text-bg-primary rounded-pill">14</span>
                </li>
                <li class="list-group-item d-flex justify-content-between align-items-start">
                  <img src="https://pbs.twimg.com/profile_images/864104988146114560/MSWTWwno.jpg" className='profile-photo' alt="profile" height={'50'} />
                  <div class="ms-2 me-auto">
                    <div class="fw-bold">Riya Sati</div>
                    Hello! Riya How are you?
                  </div>
                  <span class="badge text-bg-primary rounded-pill">14</span>
                </li>
                <li class="list-group-item d-flex justify-content-between align-items-start">
                  <img src="https://pbs.twimg.com/profile_images/864104988146114560/MSWTWwno.jpg" className='profile-photo' alt="profile" height={'50'} />
                  <div class="ms-2 me-auto">
                    <div class="fw-bold">Riya Sati</div>
                    Hello! Riya How are you?
                  </div>
                  <span class="badge text-bg-primary rounded-pill">14</span>
                </li>
              </ol>
            </div>
          </div>
          <div className="col-lg-9 right_dashboard">
            <nav className='bg-light'>
              <div className="row px-3">
                <div className="col-lg-3">
                  <img src="https://pbs.twimg.com/profile_images/864104988146114560/MSWTWwno.jpg" className='profile-photo' alt="profile" height={'50'} />
                  <span className='ms-3'><b>Riya Sati</b></span>
                </div>
                <div className="col-lg-9 text-end align-content-center">
                  <span className='me-2'><b>Setting</b></span> |
                  <span className='me-2 ms-2'><b>Search</b></span> |
                  <span className='ms-2'><b>Profile</b></span>
                </div>
              </div>
            </nav>
            <div className='chat'>
              {
                messages.map((item) => (
                  <div key={item.id} className={item.type}>{item.msg}</div>
                ))
              }
            </div>
            <div className="msg_input">
              <input type="text" onChange={handleMessageChange} value={newMessage.msg} placeholder='Type Your Message Here.' />
              <button className="btn btn-success px-4" onClick={handleMsgSend}>Send</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
