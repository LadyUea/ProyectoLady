const handleRegister = async () => {
  const result = await registerSchema.safeParseAsync({
    name,
    email,
    password,
    confirmPassword,
  });

  if (!result.success) {
    Alert.alert("Error", result.error.errors[0].message);
    return;
  }

  Alert.alert("Registro exitoso", "Usuario registrado correctamente");
  router.replace("/dashboard");
};
