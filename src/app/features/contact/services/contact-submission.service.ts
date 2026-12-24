import { Injectable, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import {
  ContactInquiryPayload,
  ContactSubmissionResult,
  ContactSubmissionStatus,
} from '../models/model';

export interface ContactSubmissionAdapter {
  submit(payload: ContactInquiryPayload): Promise<ContactSubmissionResult>;
}

@Injectable({ providedIn: 'root' })
export class ContactSubmissionService {
  private readonly endpoint = 'https://api.web3forms.com/submit';
  // Configuración del access_key de Web3Forms en environment o archivo de configuración del sitio
  private readonly accessKey = environment.web3FormsAccessKey;

  readonly status = signal<ContactSubmissionStatus>('idle');
  readonly feedbackMessage = signal<string>('');

  async submit(payload: ContactInquiryPayload): Promise<ContactSubmissionResult> {
    if (payload.botcheck) {
      this.status.set('success');
      this.feedbackMessage.set('Mensaje enviado correctamente.');
      return { ok: true, message: 'Spam filtered', provider: 'web3forms' };
    }

    if (!this.accessKey) {
      this.status.set('error');
      this.feedbackMessage.set(
        'El servicio de envío aún no tiene clave configurada. Puedes escribirme por correo directo.'
      );
      return { ok: false, message: 'Missing Web3Forms access key', provider: 'fallback' };
    }

    this.status.set('submitting');
    this.feedbackMessage.set('');

    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: this.accessKey,
          name: payload.name,
          email: payload.email,
          subject: payload.subject,
          message: payload.message,
          from_name: 'Project NOVA — Contacto',
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && data.success) {
        this.status.set('success');
        this.feedbackMessage.set('¡Gracias! Tu mensaje fue enviado correctamente.');
        return { ok: true, message: data.message ?? 'Sent', provider: 'web3forms' };
      }

      this.status.set('error');
      this.feedbackMessage.set(
        data.message ?? 'No se pudo enviar el mensaje. Intenta de nuevo o usa el correo directo.'
      );
      return { ok: false, message: this.feedbackMessage(), provider: 'web3forms' };
    } catch {
      this.status.set('error');
      this.feedbackMessage.set(
        'Error de red al enviar el formulario. Intenta más tarde o usa el correo directo.'
      );
      return { ok: false, message: this.feedbackMessage(), provider: 'fallback' };
    }
  }

  reset(): void {
    this.status.set('idle');
    this.feedbackMessage.set('');
  }
}