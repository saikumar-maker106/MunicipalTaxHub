import { LightningElement } from 'lwc';

export default class MunicipalTaxPortal extends LightningElement {
    assessments = [
        { id: 'TAX-2026-001', property: 'PROP-9041', zone: 'Zone A - Commercial', value: '$850,000', tax: '$12,750', status: 'Paid', statusClass: 'badge-paid' },
        { id: 'TAX-2026-002', property: 'PROP-3312', zone: 'Zone B - Residential', value: '$420,000', tax: '$4,200', status: 'Pending', statusClass: 'badge-pending' },
        { id: 'TAX-2026-003', property: 'PROP-5541', zone: 'Zone A - Commercial', value: '$1,200,000', tax: '$18,000', status: 'Paid', statusClass: 'badge-paid' },
        { id: 'TAX-2026-004', property: 'PROP-1102', zone: 'Zone C - Industrial', value: '$2,100,000', tax: '$31,500', status: 'Pending', statusClass: 'badge-pending' }
    ];
}
