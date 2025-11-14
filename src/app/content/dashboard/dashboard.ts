import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UploadService } from '../../services/upload.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html'
})
export class Dashboard {
  file: File | undefined;
  constructor(private uploadService: UploadService) { }

  fileChangeEvent(event: any) {
    this.file = event.target.files[0]
    console.log("File:", this.file);
  }


  convertPDFtoXML() {
    if (!this.file) {
      console.error("Keine Datei ausgewählt!");
      return;
    }
    const formdata: FormData = new FormData();
    formdata.append('file', this.file);

    this.uploadService.uploadPDF(formdata);
  }
}
