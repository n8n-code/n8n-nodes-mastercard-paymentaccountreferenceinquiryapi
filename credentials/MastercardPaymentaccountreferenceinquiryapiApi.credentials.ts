import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class MastercardPaymentaccountreferenceinquiryapiApi implements ICredentialType {
        name = 'N8nDevMastercardPaymentaccountreferenceinquiryapiApi';

        displayName = 'Mastercard Paymentaccountreferenceinquiryapi';

        icon: Icon = { light: 'file:../nodes/MastercardPaymentaccountreferenceinquiryapi/mastercard-paymentaccountreferenceinquiryapi.svg', dark: 'file:../nodes/MastercardPaymentaccountreferenceinquiryapi/mastercard-paymentaccountreferenceinquiryapi.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Mastercard Paymentaccountreferenceinquiryapi server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
