import { Component, inject } from '@angular/core';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { FormBuilder, FormGroup, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import { PasswordModule } from 'primeng/password';
import "primeicons/primeicons.css";
import { NavbarGeneralComponent } from "../../shared/components/navbar-general-component/navbar-general-component";
import { FooterComponent } from "../../shared/components/footer-component/footer-component";
import { SelectModule } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { PrimeNG } from 'primeng/config';
import { FileUpload } from 'primeng/fileupload';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { BadgeModule } from 'primeng/badge';
import { HttpClientModule } from '@angular/common/http';
import { ProgressBar } from 'primeng/progressbar';
import { ToastModule } from 'primeng/toast';


@Component({
  selector: 'app-requested-product-form.page',
  imports: [
    InputTextModule,
    FloatLabelModule,
    FormsModule,
    PasswordModule,
    ReactiveFormsModule,
    NavbarGeneralComponent,
    FooterComponent,
    SelectModule,
    FileUpload,
    ButtonModule,
    CommonModule,
    BadgeModule,
    HttpClientModule,
    ProgressBar,
    ToastModule,



  ],
  templateUrl: './requested-product-form.page.html',
  styleUrl: './requested-product-form.page.css',
  providers: [MessageService]
})
export class RequestedProductFormPage {

  fb = inject(FormBuilder);
  registerForm!: FormGroup;

  // Form Variables
  value3: string = 'Write your description here...';
  category = ["Packging", "Raw Material", "Plastic", "Glass", "Other"];
  subCategory = ["Sub Category 1", "Sub Category 2", "Sub Category 3"];
  material = ["Material 1", "Material 2", "Material 3"];

  // File Upload Variables
  files: { size: number }[] = [];
  totalSize: number = 0;
  totalSizePercent: number = 0;
  index: any;
  constructor(private config: PrimeNG, private messageService: MessageService) { }


  ngOnInit() {
    this.registerForm = this.fb.group({
      productName: ['', [Validators.required]],
      description: ['', [Validators.required]],
      category: ['', [Validators.required]],
      subCategory: ['', [Validators.required]],
      material: ['', [Validators.required]],
      packageSize: ['', [Validators.required]],
      productHeight: ['', [Validators.required]],
      productLength: ['', [Validators.required]],
      productWidth: ['', [Validators.required]],
      productWeight: ['', [Validators.required]],
      extraInfo: [''],
    },

    );

  }

  submit() {
    if (this.registerForm.valid) {
      console.log(this.registerForm.value);
    } else {
      this.registerForm.markAllAsTouched();
    }
  }

  // File Upload Methods
  choose(event: any, callback: () => void) {
    callback();
  }

  onRemoveTemplatingFile(event: any, file: { size: any; }, removeFileCallback: (arg0: any, arg1: any) => void, index: any) {
    removeFileCallback(event, index);
    this.totalSize -= parseInt(this.formatSize(file.size));
    this.totalSizePercent = this.totalSize / 10;
  }

  onClearTemplatingUpload(clear: () => void) {
    clear();
    this.totalSize = 0;
    this.totalSizePercent = 0;
  }

  onTemplatedUpload() {
    this.messageService.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
  }

  onSelectedFiles(event: { currentFiles: { size: number }[]; }) {
    this.files = event.currentFiles;
    this.files.forEach((file) => {
      this.totalSize += parseInt(this.formatSize(file.size));
    });
    this.totalSizePercent = this.totalSize / 10;
  }

  uploadEvent(callback: () => void) {
    callback();
  }

  formatSize(bytes: number) {
    const k = 1024;
    const dm = 3;
    const sizes = this.config.translation?.fileSizeTypes ?? ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) {
      return `0 ${sizes[0]}`;
    }

    const i = Math.floor(Math.log(bytes) / Math.log(k));
    const formattedSize = parseFloat((bytes / Math.pow(k, i)).toFixed(dm));

    return `${formattedSize} ${sizes[i]}`;
  }

}
