import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';
import { Constants } from '../util/constants';
import { lerDataApi } from './DataApi';

@Pipe({ name: 'dateTimeFormat' })
export class DateTimeFormatPipe implements PipeTransform {
  private readonly datePipe = new DatePipe('en-US');

  transform(value: string | null | undefined): string {
    const data = lerDataApi(value);

    // Formato desconhecido é mostrado como veio, sem quebrar a tela.
    return data
      ? (this.datePipe.transform(data, Constants.DATE_TIME_FMT) ?? '')
      : (value ?? '');
  }
}
