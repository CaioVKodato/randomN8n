import {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	NodeOperationError,
} from 'n8n-workflow';

export class Random implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Random',
		name: 'random',
		icon: 'fa:dice',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description: 'Gera números aleatórios verdadeiros usando a API do Random.org',
		defaults: {
			name: 'Random',
		},
		inputs: ['main'],
		outputs: ['main'],
		properties: [
			{
				displayName: 'Operação',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Gerador de Números Aleatórios Verdadeiros',
						value: 'generateRandomNumber',
						description: 'Gera um número aleatório verdadeiro dentro de um intervalo especificado',
						action: 'Gerar um número aleatório',
					},
				],
				default: 'generateRandomNumber',
			},
			{
				displayName: 'Valor Mínimo',
				name: 'min',
				type: 'number',
				default: 1,
				description: 'O valor mínimo para o número aleatório (inclusivo)',
				displayOptions: {
					show: {
						operation: ['generateRandomNumber'],
					},
				},
			},
			{
				displayName: 'Valor Máximo',
				name: 'max',
				type: 'number',
				default: 100,
				description: 'O valor máximo para o número aleatório (inclusivo)',
				displayOptions: {
					show: {
						operation: ['generateRandomNumber'],
					},
				},
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const operation = this.getNodeParameter('operation', i) as string;

				if (operation === 'generateRandomNumber') {
					const min = this.getNodeParameter('min', i) as number;
					const max = this.getNodeParameter('max', i) as number;

				// Validar parâmetros de entrada
				if (!Number.isInteger(min) || !Number.isInteger(max)) {
					throw new NodeOperationError(this.getNode(), 'Os valores mínimo e máximo devem ser números inteiros');
				}

				if (min >= max) {
					throw new NodeOperationError(this.getNode(), 'O valor mínimo deve ser menor que o valor máximo');
				}

				// Chamar API do Random.org
					const randomNumber = await generateRandomNumber(this, min, max);

					returnData.push({
						json: {
							randomNumber,
							min,
							max,
							timestamp: new Date().toISOString(),
						},
						pairedItem: { item: i },
					});
				}
				} catch (error) {
					if (this.continueOnFail()) {
						returnData.push({
							json: { error: (error as Error).message },
							pairedItem: { item: i },
						});
					} else {
						throw error;
					}
				}
		}

		return [returnData];
	}
}

async function generateRandomNumber(executeFunctions: IExecuteFunctions, min: number, max: number): Promise<number> {
	const url = `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`;
	
	try {
		const response = await executeFunctions.helpers.request({
			method: 'GET',
			url,
			json: false,
		});

		const randomNumber = parseInt(response.trim(), 10);
		
		if (isNaN(randomNumber)) {
			throw new NodeOperationError(executeFunctions.getNode(), 'Resposta inválida da API do Random.org');
		}

		return randomNumber;
	} catch (error) {
		throw new NodeOperationError(executeFunctions.getNode(), `Falha ao gerar número aleatório: ${(error as Error).message}`);
	}
}
