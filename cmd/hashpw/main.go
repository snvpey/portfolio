// Prints an ADMIN_PASSWORD_HASH for the password given on stdin: echo -n 'secret' | go run ./cmd/hashpw
package main

import (
	"crypto/rand"
	"fmt"
	"io"
	"os"
	"strings"

	handler "github.com/snvpey/portfolio/api"
)

func main() {
	pw, _ := io.ReadAll(os.Stdin)
	salt := make([]byte, 16)
	_, _ = rand.Read(salt)
	fmt.Println(handler.HashPassword(strings.TrimRight(string(pw), "\r\n"), salt))
}
