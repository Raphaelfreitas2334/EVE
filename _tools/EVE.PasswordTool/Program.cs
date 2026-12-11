
using System.Text;
using EVE.Infrastructure.Persistence.Entities;
using Microsoft.AspNetCore.Identity;

var user = new User
{
    LoginEmail = "teste.ia@eve.test",
    NormalizedLoginEmail = "TESTE.IA@EVE.TEST",
    UserStatus = "Active"
};

Console.WriteLine("Gerador de senha temporária do EVE");
Console.WriteLine();

var password = ReadHiddenPassword();

if (password.Length < 12)
{
    Console.WriteLine("Utilize uma senha com pelo menos 12 caracteres.");
    return;
}

var hasher = new PasswordHasher<User>();

string passwordHash = hasher.HashPassword(user, password);

Console.WriteLine();
Console.WriteLine("HASH GERADO:");
Console.WriteLine(passwordHash);

static string ReadHiddenPassword()
{
    Console.Write("Digite a senha temporária: ");

    var builder = new StringBuilder();

    while (true)
    {
        var key = Console.ReadKey(intercept: true);

        if (key.Key == ConsoleKey.Enter)
            break;

        if (key.Key == ConsoleKey.Backspace)
        {
            if (builder.Length > 0)
            {
                builder.Length--;
                Console.Write("\b \b");
            }

            continue;
        }

        if (!char.IsControl(key.KeyChar))
        {
            builder.Append(key.KeyChar);
            Console.Write("*");
        }
    }

    Console.WriteLine();

    return builder.ToString();
}
