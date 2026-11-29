import type {BirthFormState} from '@/components/BirthForm';
import type {BirthInfo} from './types';
import {calculateTrueSolarTime,isValidGregorianDate,shiftGregorianDate} from './true-solar-time';

/** Small form-only utilities; intentionally independent from city catalogs and share URL parsing. */
export function birthFormProblem(form:BirthFormState|null,now=new Date()):string{
 if(!form)return 'Vui lòng nhập đủ thông tin sinh.';
 if(form.civilTimeIssue)return form.civilTimeIssue;
 const y=Number(form.year),m=Number(form.month),d=Number(form.day);
 if(y<1900||y>Math.min(2050,now.getFullYear())||!isValidGregorianDate(y,m,d)||new Date(y,m-1,d)>new Date(now.getFullYear(),now.getMonth(),now.getDate()))return 'Ngày sinh phải hợp lệ, từ năm 1900 đến hôm nay.';
 if(!form.province||!form.city||!Number.isFinite(form.longitude)||Math.abs(form.longitude)>180)return 'Vui lòng chọn nơi sinh hoặc nhập kinh độ hợp lệ.';
 if(form.province==='Nước ngoài'&&(!Number.isFinite(form.utcOffsetMinutes)||form.utcOffsetMinutes! < -12*60||form.utcOffsetMinutes! > 14*60))return 'Vui lòng nhập múi giờ UTC tại thời điểm sinh.';
 if(!form.unknownTime&&(!form.clockHour.trim()||!form.clockMinute.trim()||!Number.isInteger(Number(form.clockHour))||Number(form.clockHour)<0||Number(form.clockHour)>23||!Number.isInteger(Number(form.clockMinute))||Number(form.clockMinute)<0||Number(form.clockMinute)>59||!Number.isInteger(Number(form.clockSecond||0))||Number(form.clockSecond||0)<0||Number(form.clockSecond||0)>59))return 'Vui lòng nhập giờ, phút và giây hợp lệ.';
 return '';
}
export function solarPreview(form:BirthFormState){
 return calculateTrueSolarTime({year:Number(form.year),month:Number(form.month),day:Number(form.day),clockHour:Number(form.clockHour),clockMinute:Number(form.clockMinute),clockSecond:Number(form.clockSecond||0),longitude:form.trueSolar===false?undefined:form.longitude,utcOffsetMinutes:form.utcOffsetMinutes??420});
}
export function formToBirthInfo(form:BirthFormState):BirthInfo{
 if(form.civilTimeIssue)throw new RangeError(form.civilTimeIssue);
 if(form.unknownTime)throw new RangeError('Chưa xác định giờ sinh; không thể lập một lá số chắc chắn.');
 let y=Number(form.year),m=Number(form.month),d=Number(form.day);
 if(!isValidGregorianDate(y,m,d)||!form.clockHour.trim()||!form.clockMinute.trim())throw new RangeError('Ngày hoặc giờ sinh không hợp lệ.');
 const clockHour=Number(form.clockHour),clockMinute=Number(form.clockMinute),clockSecond=Number(form.clockSecond||0);
 if(![clockHour,clockMinute,clockSecond].every(Number.isInteger)||clockHour<0||clockHour>23||clockMinute<0||clockMinute>59||clockSecond<0||clockSecond>59)throw new RangeError('Giờ sinh không hợp lệ.');
 const origInput={year:y,month:m,day:d,clockHour,clockMinute,clockSecond};
 const solar=solarPreview(form),lateZishi=form.lateZishi??'next-day';
 const dayOffset=solar.dayOffset+(lateZishi==='next-day'&&solar.branch===0&&solar.normalizedMinutes>=1380?1:0);
 ({year:y,month:m,day:d}=shiftGregorianDate({year:y,month:m,day:d},dayOffset));
 return {year:y,month:m,day:d,hour:solar.branch,gender:form.gender,name:form.name||undefined,province:form.province||undefined,city:form.city||undefined,longitude:form.province?form.longitude:undefined,longitudeReferenceId:form.longitudeReferenceId,origInput,timeConvention:{trueSolar:form.trueSolar!==false,lateZishi,utcOffsetMinutes:form.utcOffsetMinutes??420}};
}