import { Pipe, PipeTransform } from '@angular/core';
import { REQUEST_STATUS_CONFIG } from '../../helpers/request-status.config';

@Pipe({
  name: 'requestStatus',
  standalone: true
})
export class RequestStatusPipe implements PipeTransform {
  transform(status: keyof typeof REQUEST_STATUS_CONFIG | undefined): string {
    return status ? REQUEST_STATUS_CONFIG[status]?.label ?? '' : '';
  }
}
