import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class MastercardPaymentaccountreferenceinquiryapi implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Mastercard Paymentaccountreferenceinquiryapi',
                name: 'N8nDevMastercardPaymentaccountreferenceinquiryapi',
                icon: { light: 'file:./mastercard-paymentaccountreferenceinquiryapi.svg', dark: 'file:./mastercard-paymentaccountreferenceinquiryapi.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Unified Mastercard interface for payment card acceptance customers.',
                defaults: { name: 'Mastercard Paymentaccountreferenceinquiryapi' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevMastercardPaymentaccountreferenceinquiryapiApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
