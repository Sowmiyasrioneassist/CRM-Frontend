import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  form!: FormGroup;
  hidePassword = true;
  isLoading = false;
  loginError: string | null = null;

  constructor(
    private auth: AuthService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) { }

  ngOnInit(): void {
    this.form = new FormGroup({
      username: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required])
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    
    this.isLoading = true;
    this.loginError = null;
    
    const { username, password } = this.form.value as { username: string; password: string };
    this.auth.login(username, password).subscribe({
      next: (success) => {
        this.isLoading = false;
        if (success) {
          this.router.navigate(['/dashboard']);
        } else {
          this.loginError = 'Invalid username or password. Please try again.';
          this.forceErrorDisplay();
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.loginError = 'An error occurred during login. Please try again.';
        console.error('Login error:', error);
        this.forceErrorDisplay();
      }
    });
  }

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

  forgotPassword(event: Event): void {
    event.preventDefault();
    alert('Forgot password functionality will be implemented soon. Please contact your administrator.');
  }

  private forceErrorDisplay(): void {
    // Multiple change detection attempts to ensure error message displays immediately
    setTimeout(() => {
      this.cdr.detectChanges();
      
      setTimeout(() => {
        this.ngZone.run(() => {
          this.cdr.detectChanges();
          
          // Direct DOM manipulation as fallback to ensure error visibility
          setTimeout(() => {
            this.updateErrorMessageDOM();
          }, 50);
        });
      }, 20);
    }, 10);
  }

  private updateErrorMessageDOM(): void {
    // Find error message element and ensure it's visible
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
      const htmlElement = element as HTMLElement;
      if (htmlElement.textContent?.includes('Invalid username') || 
          htmlElement.textContent?.includes('An error occurred')) {
        htmlElement.style.display = 'block';
        htmlElement.style.visibility = 'visible';
        htmlElement.style.opacity = '1';
        htmlElement.style.color = '#dc3545';
        htmlElement.style.fontWeight = '500';
        htmlElement.style.marginTop = '10px';
        htmlElement.style.padding = '10px';
        htmlElement.style.backgroundColor = '#f8d7da';
        htmlElement.style.border = '1px solid #f5c6cb';
        htmlElement.style.borderRadius = '4px';
        
        // Force a reflow to ensure the styles are applied
        htmlElement.offsetHeight;
      }
    });
  }
}
