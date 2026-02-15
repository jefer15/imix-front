import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RequestService } from '../../core/services/request/request.service';
import { Request } from '../../core/models/request/request.model';
import { RequestStatusPipe } from '../../shared/pipes/request-status/request-status.pipe';
import { RequestStatusColorPipe } from '../../shared/pipes/request-status/request-status-color.pipe';

@Component({
  selector: 'app-requests',
  standalone: true,
  imports: [CommonModule, RequestStatusPipe, RequestStatusColorPipe],
  templateUrl: './requests.component.html',
})
export class RequestsComponent {

  content = signal('');
  loading = signal(false);
  error = signal<string | null>(null);
  response = signal<Request | null>(null);

  private requestService = inject(RequestService);

  sendRequest() {
    if (!this.content().trim()) return;

    this.loading.set(true);
    this.error.set(null);
    this.response.set(null);

    this.requestService.create({ content: this.content() }).subscribe({
      next: (res) => {
        this.content.set('');
        this.response.set(res);
        this.loading.set(false);
        if (res.status === 'FAILED') {
          this.error.set('La IA falló procesando la solicitud');
        }
      },
      error: (err) => {
        this.error.set('Error al enviar la solicitud');
        this.loading.set(false);
      }
    });
  }
}
