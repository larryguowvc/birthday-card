import { useState } from 'react';
import './App.css';

function App() {
  // 表单数据
  const [form, setForm] = useState({
    name: '',
    birthday: '',
    gender: 'male'
  });
  const [showCard, setShowCard] = useState(false);

  // 生成贺卡
  const generateCard = (e) => {
    e.preventDefault();
    if (!form.name || !form.birthday) return alert('请填写完整信息');
    setShowCard(true);
  };

  return (
    <div className="app">
      <div className="container">
        <h1>🎂 Flash 风格生日贺卡生成器</h1>
        
        {/* 表单 */}
        <form onSubmit={generateCard} className="form">
          <input
            placeholder="请输入姓名"
            value={form.name}
            onChange={(e) => setForm({...form, name: e.target.value})}
          />
          <input
            type="date"
            value={form.birthday}
            onChange={(e) => setForm({...form, birthday: e.target.value})}
          />
          <select
            value={form.gender}
            onChange={(e) => setForm({...form, gender: e.target.value})}
          >
            <option value="male">男生</option>
            <option value="female">女生</option>
          </select>
          <button type="submit">生成贺卡</button>
        </form>

        {/* 贺卡展示区 */}
        {showCard && (
          <div className={`card ${form.gender}`}>
            <h2>🎉 生日快乐！</h2>
            <h3>{form.name}</h3>
            <p>生日：{form.birthday}</p>
            <div className="blink">✨ 祝你天天开心，万事顺意 ✨</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
