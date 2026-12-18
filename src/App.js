import React, {Component} from 'react';
import logo from './logo.svg';
import './App.css';
import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/navbar';
import Game from './components/Game';
import { Layout } from 'antd';

const { Content } = Layout;


class App extends Component{
render() {
  return (
    <Layout>
       <Content className="background-image">
        {
    <div className="App">
      <Navbar />
      <Game />
    </div>
    /* Your website content goes here */}
      </Content>
    </Layout>
  );
}
}
export default App;
