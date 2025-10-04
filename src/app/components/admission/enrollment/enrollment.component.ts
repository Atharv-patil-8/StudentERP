import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-enrollment',
  standalone: true,
  imports: [CommonModule,          // <-- Import it here
    ReactiveFormsModule],
  templateUrl: './enrollment.component.html',
  styleUrl: './enrollment.component.css'
})
export class EnrollmentComponent implements OnInit {
  admissionForm!: FormGroup;
  currentStep: 'personal' | 'academic' | 'documents' | 'declaration' = 'personal';

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.admissionForm = this.fb.group({
      // --- PERSONAL DETAILS ---
      studentFullname: ['', Validators.required],
      studentDob: ['', Validators.required],
      studentGender: ['', Validators.required],
      fatherName: ['', Validators.required],
      motherName: ['', Validators.required],
      studentPhone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]], // 10 digits
      studentEmail: ['', [Validators.required, Validators.email]],
      studentAddress: ['', Validators.required],

      // --- ACADEMIC DETAILS ---
      studentAadhaar: ['', [Validators.required, Validators.pattern(/^\d{12}$/)]], // 12 digits
      studentCategory: ['', Validators.required],
      studentCourse: ['', Validators.required],
      studentQualification: ['', Validators.required],

      // --- DOCUMENTS (File input handling is more complex, just track a dummy field) ---
      // Note: File uploads need special handling; this field is for demonstration.
      studentDocs: [''],

      // --- DECLARATION ---
      studentDeclaration: [false, Validators.requiredTrue] // Must be checked
    });
  }

  // Helper to easily access form controls in the template
  get f() {
    return this.admissionForm.controls;
  }

  // Function to check if a specific form group (a step) is valid
  // We'll define which controls belong to which step.
  isStepValid(step: 'personal' | 'academic' | 'documents' | 'declaration'): boolean {
    const controlsToValidate: string[] = [];

    switch (step) {
      case 'personal':
        controlsToValidate.push(
          'studentFullname', 'studentDob', 'studentGender', 
          'fatherName', 'motherName', 'studentPhone', 
          'studentEmail', 'studentAddress'
        );
        break;
      case 'academic':
        controlsToValidate.push(
          'studentAadhaar', 'studentCategory', 
          'studentCourse', 'studentQualification'
        );
        break;
      case 'documents':
        // No required field validation in this simple example.
        return true;
      case 'declaration':
        controlsToValidate.push('studentDeclaration');
        break;
    }

    // Mark all controls in the step as 'touched' to display errors
    controlsToValidate.forEach(controlName => {
        this.admissionForm.get(controlName)?.markAsTouched();
    });

    // Check if ALL controls in the step are valid
    return controlsToValidate.every(controlName => this.admissionForm.get(controlName)?.valid);
  }

  // Navigation function
  goToStep(stepName: 'academic' | 'documents' | 'declaration') {
    if (stepName === 'academic') {
      if (this.isStepValid('personal')) {
        this.currentStep = 'academic';
      }
    } else if (stepName === 'documents') {
      if (this.isStepValid('academic')) {
        this.currentStep = 'documents';
      }
    } else if (stepName === 'declaration') {
      // You can add logic here to check if required docs were uploaded
      this.currentStep = 'declaration';
    }
  }

  onSubmit() {
    // Final validation
    this.admissionForm.markAllAsTouched();
    if (!this.isStepValid('declaration')) {
        return; // Stop submission if declaration is not checked
    }
    
    // Check previous steps to be safe, although navigation should prevent this.
    if (this.admissionForm.valid) {
      console.log('Form Submitted Successfully:', this.admissionForm.value);
      alert('Application Submitted!');
    } else {
      console.log('Form is invalid. Cannot submit.');
      alert('Please correct the errors before submitting.');
    }
  }
}
