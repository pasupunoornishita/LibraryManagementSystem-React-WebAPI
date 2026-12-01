import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import BookList from "./pages/Books/BookList";
import AddBook from "./pages/Books/AddBook";
import EditBook from "./pages/Books/EditBook";

import CategoryList from "./pages/Categories/CategoryList";
import AddCategory from "./pages/Categories/AddCategory";
import EditCategory from "./pages/Categories/EditCategory";

import AuthorList from "./pages/Authors/AuthorList";
import AddAuthor from "./pages/Authors/AddAuthor";
import EditAuthor from "./pages/Authors/EditAuthor";

import PublisherList from "./pages/Publishers/PublisherList";
import AddPublisher from "./pages/Publishers/AddPublisher";
import EditPublisher from "./pages/Publishers/EditPublisher";

import MemberList from "./pages/Members/MemberList";
import AddMember from "./pages/Members/AddMember";
import EditMember from "./pages/Members/EditMember";

import BookIssueList from "./pages/BookIssues/BookIssueList";
import IssueBook from "./pages/BookIssues/IssueBook";
import ReturnBook from "./pages/BookIssues/ReturnBook";
import ReturnBookList from "./pages/BookIssues/ReturnBookList";

import ReservationList from "./pages/Reservations/ReservationList";
import AddReservation from "./pages/Reservations/AddReservation";

import FineList from "./pages/FineManagement/FineList";

import Reports from "./pages/Reports/Reports";

import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  
  return (
    
    <BrowserRouter>
      
      <Routes>
        
        <Route path="/" element={<Login />} />
        
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}/>
        
        <Route path="/books" element={<ProtectedRoute><BookList/></ProtectedRoute>}/>
        <Route path="/books/add" element={<ProtectedRoute><AddBook/></ProtectedRoute>}/>
        <Route path="/books/edit/:id" element={<ProtectedRoute><EditBook/></ProtectedRoute>}/>

        <Route path="/categories" element={<ProtectedRoute><CategoryList /></ProtectedRoute>}/>
        <Route path="/categories/add" element={<ProtectedRoute><AddCategory /></ProtectedRoute>}/>
        <Route path="/categories/edit/:id" element={<ProtectedRoute><EditCategory /></ProtectedRoute>}/>

        <Route path="/authors" element={<ProtectedRoute><AuthorList /></ProtectedRoute>}/>
        <Route path="/authors/add" element={<ProtectedRoute><AddAuthor /></ProtectedRoute>}/>
        <Route path="/authors/edit/:id" element={<ProtectedRoute><EditAuthor /></ProtectedRoute>}/>

        <Route path="/publishers" element={<ProtectedRoute><PublisherList /></ProtectedRoute>}/>
        <Route path="/publishers/add" element={<ProtectedRoute><AddPublisher /></ProtectedRoute>}/>
        <Route path="/publishers/edit/:id" element={<ProtectedRoute><EditPublisher /></ProtectedRoute>}/>

        <Route path="/members" element={<ProtectedRoute><MemberList/></ProtectedRoute>}/>
        <Route path="/members/add" element={<ProtectedRoute><AddMember/></ProtectedRoute>}/>
        <Route path="/members/edit/:id" element={<ProtectedRoute><EditMember/></ProtectedRoute>}/>
        
        <Route path="/bookissues" element={<ProtectedRoute><BookIssueList /></ProtectedRoute>}/>
        <Route path="/bookissues/issue" element={<ProtectedRoute><IssueBook /></ProtectedRoute>}/>
        <Route path="/bookissues/return/:id" element={<ProtectedRoute><ReturnBook /></ProtectedRoute>}/>
        
        <Route path="/returnbooks" element={<ProtectedRoute><ReturnBookList /></ProtectedRoute>}/>

        <Route path="/reservations" element={<ProtectedRoute><ReservationList /></ProtectedRoute>}/>
        <Route path="/reservations/add" element={<ProtectedRoute><AddReservation /></ProtectedRoute>}/>

        <Route path="/fines" element={<ProtectedRoute><FineList /></ProtectedRoute>}/>

        <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>}/>
      
      </Routes>

    </BrowserRouter>

  );

}

export default App;