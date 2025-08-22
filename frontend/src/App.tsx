import React from "react";
import Dashboard from "./pages/Dashboard";
import EMRRecords from "./pages/EMRRecords";
import EMREditor from "./pages/EMREditor";
import PatientList from "./pages/PatientList";
import DoctorList from "./pages/DoctorList";
import AppointmentBooking from "./pages/AppointmentBooking";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";

function App() {
  return (
    <Router>
      <Switch>
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/patients" component={PatientList} />
        <Route path="/doctors" component={DoctorList} />
        <Route path="/emr/:patientId" component={EMRRecords} />
        <Route path="/emr-edit/:emrId" component={EMREditor} />
        <Route path="/appointments" component={AppointmentBooking} />
        <Route path="/" component={Dashboard} />
      </Switch>
    </Router>
  );
}

export default App;