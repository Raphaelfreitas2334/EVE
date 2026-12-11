
using EVE.Infrastructure.Persistence.Entities;
using Microsoft.AspNetCore.Identity;

Console.WriteLine("EVE ERP - Gerador de Hash de Senha");
Console.WriteLine("-----------------------------------");

Console.Write("Digite a senha do administrador: ");

var password = ReadPassword();

if (password.Length < 12)
{
    Console.WriteLine("\nA senha precisa ter pelo menos 12 caracteres.");
    return;
}

var user = new User();

var passwordHasher = new PasswordHasher<User>();

var passwordHash = passwordHasher.HashPassword(
    user,
    password
);

Console.WriteLine("\n\nHash gerado com sucesso:");
Console.WriteLine(passwordHash);

Console.WriteLine(
    "\nCopie o hash para utilizar no script de inicialização."
);

static string ReadPassword()
{
    var characters = new List<char>();

    while (true)
    {
        var key = Console.ReadKey(intercept: true);

        if (key.Key == ConsoleKey.Enter)
            break;

        if (key.Key == ConsoleKey.Backspace)
        {
            if (characters.Count > 0)
                characters.RemoveAt(characters.Count - 1);

            continue;
        }

        if (!char.IsControl(key.KeyChar))
            characters.Add(key.KeyChar);
    }

    return new string(characters.ToArray());
}
