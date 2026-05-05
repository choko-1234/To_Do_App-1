import { useState } from 'react'
import './App.css'
import "tailwindcss";


function App() {
  interface task{
    id: number,
    title: string,
    description: string,
    completed: boolean
  }

  const [inputTitle, setInputTitle] = useState("");
  const [inputDesc, setInputDesc] = useState("");

  const [tasks, setTasks] = useState<task[]>([
    {
      id: 1,
      title: "マニピュレーションの課題",
      description: "大２回の課題を提出する",
      completed: false
    },
    {
      id: 2,
      title: "タスク2",
      description: "タスク2の説明",
      completed: true
    }
  ]) //　タスクのリストを初期化

  const addTask = (title : string, description : string) => {
    if (inputTitle === "") return; 
    const newTask = {
      id: Date.now(), // タスクのIDを現在のタイムスタンプで生成
      title,
      description,
      completed: false
    }
    setTasks([...tasks, newTask])
    setInputTitle("");
    setInputDesc("");
     // 新しいタスクをタスクリストに追加
    }

    const removeTask = (id : number) => {
      const updatedTasks = tasks.filter(t => t.id !== id); // タスクのIDが一致しないタスクだけを残すことで、指定されたIDのタスクを削除する。
      setTasks(updatedTasks);
    }

    const completeTask = (task : number) => {
      const updatedTasks = tasks.map(t => 
        t.id === task ? { ...t, completed: !t.completed } : t
      );
      setTasks(updatedTasks); // タスクの完了状態を切り替えるための関数。タスクのIDが一致するタスクのcompletedプロパティを反転させる.
    }

    // const updatedTasks = tasks.map(t => 
    //   t.id === task.id ? { ...t, completed: !t.completed } : t
    // );
    // setTasks(updatedTasks); // タスクの完了状態を切り替えるための関数。タスクのIDが一致するタスクのcompletedプロパティを反転させる.



  return (
    <div style = {{backgroundColor: '#d9e2f0', minHeight: '100vh', padding: '20px'}}> {/*全体の背景色と余白を指定。minHeightは画面全体を覆うための指定。*/}
       <div style = {{padding: '30px',borderRadius: '20px'}}> {/*ここのcolorを指定すると、子となるh1タグのcolorも変わってしまうため、h1タグのcolorをwhiteに指定している。 */}
        <h1 style = {{color: "black", fontWeight: "bold",fontSize: "45px",padding: '10px',marginTop: '40px'}}>Task Manager</h1>
        <p style = {{color: "#807f9b", fontSize: "34px"}}>タスク管理アプリへようこそ！</p>
        </div>

        <div style = {{marginLeft: '40px', textAlign: 'left', padding: '20px',fontWeight: "bold"}}> {/*ここのcolorを指定すると、子となるpタグのcolorも変わってしまうため、pタグのcolorを#a99f9fに指定している。 */}
          <p style = {{color: "#a99f9f", fontSize: "24px"}}>YOUR TASKS ({tasks.length})</p>

        </div>
        {tasks.length === 0 ? (
          <div style = {{marginLeft: '40px', textAlign: 'left', padding: '50px',backgroundColor: '#ffffff', border: '2px dashed #dedbdb', borderRadius: '20px', margin: '50px'}}> {/*ここのcolorを指定すると、子となるpタグのcolorも変わってしまうため、pタグのcolorを#a99f9fに指定している。 */}
          <p style = {{color: "#a99f9f", fontSize: "20px", textAlign: 'center'}}>タスクがありません。新しいタスクを追加してください！</p>
          </div>
        ) : null }

        {tasks.length > 0 && (
          <div style = {{margin: '20px'}}> {/*タスクがある場合にタスクを表示するためのコンテナ。marginとpaddingで余白を指定。*/}
            {tasks.map((task) => (
              <div key = {task.id} style = {{display: 'flex', alignItems: 'center', backgroundColor: '#ffffff', borderRadius: '12px', padding: '15px 20px', margin: '8px 0'}}>
                <button style = {{width: '28px', height: '28px', borderRadius: '50%', border: '2px solid #ccc', backgroundColor: 'transparent', marginRight: '15px', flexShrink: 0}} onClick={() => { completeTask(task.id) }}>
                  {task.completed && <span style = {{color: '#ffffff', fontSize: '18px',backgroundColor: '#4caf50', padding: '2px 4px', borderRadius: '50%'}}>✓</span>}
                </button>
            
                <div style = {{flex: 1}}>  
                  <p style = {{color: "#2d3748", fontSize: "18px", fontWeight: "bold", margin: 0}}>{task.title}</p>
                  <p style = {{color: "#a99f9f", fontSize: "14px", margin: 0}}>{task.description}</p>
                </div>
                <button style = {{marginLeft: '15px', flexShrink: 0, background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: '#ccc'}} onClick={() => removeTask(task.id)}>🗑</button>
              </div>
            ))}
          </div>
        )}

        
        <div style = {{ margin: '20px 0',display: 'flex', flexDirection: 'column'}}> {/*タスク追加の入力フォームを縦に並べるためのコンテナ。marginで余白を指定。*/}
          <h2 style = {{textAlign: 'left',marginLeft : '40px',padding: '20px',fontWeight: 'bold',fontSize: '24px',color: '#0d76ee'}}>Add New Task</h2>
          <input 
            type = "text"
            placeholder = "追加するタスクのタイトル"
            value = {inputTitle}
            onChange = {(e) => setInputTitle(e.target.value)} // 入力された値をinputTitleにセットする(文法はほぼお決まりの形)
            style = {{backgroundColor: '#f7eded', padding: '10px', width: '85%', marginLeft: '55px', borderRadius: '10px', marginBottom: '15px' }}
          />
          <input 
            type = "text"
            placeholder = "追加するタスクの説明"
            value = {inputDesc}
            onChange = {(e) => setInputDesc(e.target.value)} // 入力された値をinputDescにセットする
            style = {{backgroundColor: '#f7eded', padding: '30px', width: '85%', marginLeft: '55px', borderRadius: '10px',marginBottom: '15px'}}
          />
          <button onClick = {() => addTask(inputTitle, inputDesc)} style = {{marginLeft: '55px', padding: '30px', borderRadius: '20px', backgroundColor: '#1082f4', color: '#ffffff', border: 'none', cursor: 'pointer', fontWeight: 'bold',width: '85%',fontSize: '30px'}}>+ Add Task</button>
        </div>
        

        

      
      
    </div>
  )
}

export default App
