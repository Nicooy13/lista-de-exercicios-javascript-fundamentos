// 16. Status HTTP. Leia um código e exiba o significado:
//  200, 201, 301, 400, 401, 403, 404, 500. No default, use if para dizer só a categoria
//  (2xx sucesso, 4xx erro do cliente, 5xx erro do servidor).

let httpStatus = Number(prompt('Insira o número do status HTTP:'))

switch (httpStatus) {
    case (200):
        console.log(`200 - OK. A solicitação foi bem sucedida.`);
        break;
    case (201):
        console.log(`201 - Created. A requisição foi bem sucedida e um novo recurso foi criado como resultado.`);
        break;
    case (301):
        console.log(`301 - Moved Permanently. A URL do recurso foi alterada permanentemente.`);
        break;
    case (400):
        console.log(`400 - Bad Request. O servidor não pode processar a solicitação devido à um erro de cliente.`);
        break;
    case (401):
        console.log(`401 - Unauthorized. Falha de autenticação.`);
        break;
    case (403):
        console.log(`403 - Forbidden. Autorização negada.`);
        break;
    case (404):
        console.log(`404 - Not Found. O servidor não pode encontrar o recurso solicitado.`);
        break;
    case (500):
        console.log(`500 - Internal Server Error. Falha no servidor: o servidor encontrou uma situação com a qual não sabe como lidar.`);
        break;
    default:
        if (httpStatus >= 200 && httpStatus < 300) {
            console.log(`Sucesso`);
        } else if (httpStatus >= 300 && httpStatus < 400) {
            console.log(`Redirecionamento`);
        } else if (httpStatus >= 400 && httpStatus < 500) {
            console.log(`Erro do cliente`);
        } else if (httpStatus >= 500 && httpStatus < 600) {
            console.log(`Erro do servidor`);
        }

        
}