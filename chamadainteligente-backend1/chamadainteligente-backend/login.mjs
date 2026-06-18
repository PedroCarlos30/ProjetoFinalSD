import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { GetCommand, DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

const client = DynamoDBDocumentClient.from(new DynamoDBClient({}));

export const handler = async (event) => {
  const { email, senha } = JSON.parse(event.body);
  
  const { Item: usuario } = await client.send(new GetCommand({
    TableName: 'Usuarios', Key: { usuario_id: email }
  }));

  if (!usuario || !(await bcrypt.compare(senha, usuario.senha_hash))) {
    return { statusCode: 401, body: JSON.stringify({ erro: 'Credenciais inválidas' }) };
  }

  const token = jwt.sign(
    { usuario_id: usuario.usuario_id, papel: usuario.papel },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  return { statusCode: 200, body: JSON.stringify({ token }) };
};