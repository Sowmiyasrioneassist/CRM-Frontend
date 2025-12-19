import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

interface LocationMaster { id: number; location: string; state: string; }

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})


export class ContactComponent implements OnInit {
  @Input() editMode: boolean = false;
  @Input() leadId: string | null = null;
  @Output() contactSaved = new EventEmitter<void>();
  @Output() closeModal = new EventEmitter<void>();
  
  form!: FormGroup;
  locations: LocationMaster[] = [];
  saving = false;
 
  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.form = this.fb.group({
      firstname: ['', Validators.required],
      lastname: [''],
      mobilenumber: ['', Validators.pattern('^[0-9]{10,15}$')],
      locationid: [null, Validators.required],
      email: ['', [Validators.email]],
      dateofbirth: [''],
      pannumber: [''],
      aadharnumber: [''],
      presentaddress: [''],
      pincode: [''],
      permanentaddress: [''],
      gender: [''],
      materialstatus: [''],
      noofdependent: [null],
      educationalqualification: [''],
      referencename: [''],
      productname: [''],
      status: ['1'],
      organizationid: [''],
      createdby: [''],
      createdon: [''],
      remarks: [''],
      contacttype: [''],
    });

    // Auto-fill hidden auditing fields
    this.form.patchValue({
      createdby: this.getUsername(),
      organizationid: this.getOrganizationID(),
      createdon: new Date().toISOString(),
      contacttype: 'Normal Contact',
    });
    }

  ngOnInit(): void {
    // load locations list for dropdown
    this.http.get<LocationMaster[]>(`${environment.apiUrl}/locationmaster`).subscribe({
      next: (data) => (this.locations = data),
      error: (err) => console.error('Failed to load locations', err),
    });

    // If in edit mode, load existing contact data
    if (this.editMode && this.leadId) {
      this.loadContactData();
    }
  }

  loadContactData(): void {
    if (!this.leadId) return;
    
    this.http.get<any>(`${environment.apiUrl}/leadpersonal/${this.leadId}`).subscribe({
      next: (data) => {
        console.log('Loading contact data for edit:', data);
        // Patch the form with existing data
        this.form.patchValue(data);
      },
      error: (err) => {
        console.error('Failed to load contact data', err);
        alert('Failed to load contact data for editing.');
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      //this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    const apiUrl = this.editMode && this.leadId 
      ? `${environment.apiUrl}/leadpersonal/${this.leadId}` 
      : `${environment.apiUrl}/leadpersonal`;
    
    const httpMethod = this.editMode ? this.http.put(apiUrl, this.form.value) : this.http.post(apiUrl, this.form.value);

    httpMethod.subscribe({
      next: () => {
        this.saving = false;
        const message = this.editMode ? 'Contact Updated Successfully.' : 'Contact Added Successfully.';
        alert(message);
        
        // Emit event to notify parent component
        this.contactSaved.emit();
        
        if (!this.editMode) {
          this.form.reset();
        } else {
          // Close modal in edit mode
          this.closeModal.emit();
        }
      },
      error: (err) => {
        this.saving = false;
        console.error('Failed to save contact', err);
        const message = this.editMode ? 'Failed to update contact. Please try again.' : 'Failed to add contact. Please try again.';
        alert(message);
      },
    });
  }

  cancel(): void {
    if (this.editMode) {
      this.closeModal.emit();
    } else {
      // For non-edit mode, you might want to navigate back or reset form
      this.form.reset();
    }
  }

  getUsername(): string {
    return localStorage.getItem('username') || '';
    }




      getOrganizationID(): string {
        return localStorage.getItem('organizationid') || '';
        }
}
