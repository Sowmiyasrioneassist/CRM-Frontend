import { Routes } from '@angular/router';

import { LoginComponent } from './components/login.component';
import { DashboardComponent } from './dashboard.component';
import { EmployeeEntryFormComponent } from './employee-entry-form.component';
import { AuthGuard } from './auth.guard';
import { ContactComponent } from './contact.component';
import { UnassignedContactsComponent } from './unassigned-contacts.component';
import { UnassignedLeadsComponent } from './unassignedleads.component';
import { AssignedLeadsComponent } from './assignedleads.component';
import { BranchmasterComponent } from './branchmaster.component';
import { LocationmasterComponent } from './locationmaster.component';
import { BankmasterComponent } from './bankmaster.component';
import { AssignedContactsComponent } from './assigned-contacts.component';
import { TrackContactsComponent } from './trackcontacts.component';
import { TrackLeadsComponent } from './trackleads.component';
import { CallTrackHistoryComponent } from './calltrackhistory.component';
import { ContactFollowupDetailsComponent } from './contactfollowupdetails.component';
import { ContactFollowTrackComponent } from './contactfollowtrack.component';
import { EmployeeListComponent } from './employee-list.component';
import { DailyReportComponent } from './daily-report.component';
import { StatusReportSummaryCleanComponent } from './status-report-summary-clean.component';
import { StatusFollowedAllComponent } from './statusfollowedall.component';
import { EmpWiseFollowedListComponent } from './empwisefollowedlist.component';
import { ProfileComponent } from './profile.component';
import { CustomerEntryComponent } from './customer-entry.component';
import { CustomerFollowupComponent } from './customer-followup.component';
import { OverallReportComponent } from './overall-report.component';
import { EmployeeCustomerDetailsComponent } from './employee-customer-details.component';
import { ChangePasswordComponent } from './change-password.component';
import { QrCodeGeneratorComponent } from './qr-code-generator.component';
import { ImportDataComponent } from './import-data.component';
import { DashboardHomeComponent } from './dashboard-home.component';
import { CustomerListComponent } from './customer-list.component';
import { LoanListComponent } from './loan-list.component';
import { QRContactsReportComponent } from './qr-contacts-report.component';
import { ConnectorComponent } from './connector.component';
import { ConnectorListComponent } from './connector-list.component';


export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', component: DashboardHomeComponent }, // Default dashboard home
      { path: 'employee-entry', component: EmployeeEntryFormComponent },
      { path: 'customer-entry', component: CustomerEntryComponent },
      { path: 'customer-followup', component: CustomerFollowupComponent },
      { path: 'overall-report', component: OverallReportComponent },
      { path: 'employee-customer-details', component: EmployeeCustomerDetailsComponent },
      { path: 'change-password', component: ChangePasswordComponent },
      { path: 'qr-code-generator', component: QrCodeGeneratorComponent },
      { path: 'qr-contacts-report', component: QRContactsReportComponent },
      { path: 'import-data', component: ImportDataComponent },
      { path: 'connector', component: ConnectorComponent },
      { path: 'connector-list', component: ConnectorListComponent },
      { path: 'contact', component: ContactComponent },
      { path: 'unassigned-contacts', component: UnassignedContactsComponent },
      { path: 'unassignedleads', component: UnassignedLeadsComponent },
      { path: 'assigned-contacts', component: AssignedContactsComponent },
      { path: 'assignedleads', component: AssignedLeadsComponent },
      { path: 'trackcontacts', component: TrackContactsComponent },
      { path: 'trackleads', component: TrackLeadsComponent },
      { path: 'customer-list', component: CustomerListComponent },
      { path: 'loan-list', component: LoanListComponent },
      { path: 'branchmaster', component: BranchmasterComponent },
      { path: 'employee-list', component: EmployeeListComponent },
      { path: 'daily-report', component: DailyReportComponent },
      { path: 'status-report-summary', component: StatusReportSummaryCleanComponent },
      { path: 'statusfollowedall/:statuscode', component: StatusFollowedAllComponent },
      { path: 'empwisefollowedlist/:empid/:statuscode', component: EmpWiseFollowedListComponent },
      { path: 'bankmaster', component: BankmasterComponent },
      { path: 'locationmaster', component: LocationmasterComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'calltrackhistory/:tracknumber', component: CallTrackHistoryComponent },
      { path: 'contactfollowupdetails', component: ContactFollowupDetailsComponent },
      { path: 'contactfollowtrack/:tracknumber', component: ContactFollowTrackComponent }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
