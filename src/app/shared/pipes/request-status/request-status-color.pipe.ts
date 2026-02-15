import { Pipe, PipeTransform } from '@angular/core';
import { REQUEST_STATUS_CONFIG } from '../../helpers/request-status.config';

@Pipe({
  name: 'requestStatusColor',
  standalone: true
})
export class RequestStatusColorPipe implements PipeTransform {
  transform(status: keyof typeof REQUEST_STATUS_CONFIG | undefined): string {
    return status ? REQUEST_STATUS_CONFIG[status]?.color ?? 'text-gray-600' : 'text-gray-600';
  }
}
