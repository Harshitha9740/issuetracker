import './App.css';
import React from 'react';
import IssueList from './components/IssueList';
import IssueAdd from './components/IssueAdd';
import IssueRow from './components/IssueRow';
import IssueTable from './components/IssueTable';
import IssueFilter from './components/IssueFilter';

function App (){
  
 
    return(
      <div className="App">
        
        <IssueList/>
        <IssueAdd/>
        <IssueFilter/>
        <IssueRow/>
        <IssueTable/>
      </div> 
    );
  }
export default App;