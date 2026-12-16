package com.readtogether.user.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class UserPutRequestDto {

    @NotBlank(message = "Informe um nome de exibição com pelo menos 2 caracteres.")
    @Size(min = 2, max = 100, message = "Informe um nome de exibição com pelo menos 2 caracteres.")
    private String name;

    @Size(max = 500, message = "A biografia pode ter no máximo 500 caracteres.")
    private String bio;

    @Size(max = 500, message = "A URL da foto de perfil pode ter no máximo 500 caracteres.")
    private String avatarUrl;

    public UserPutRequestDto() {}

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }
    public String getAvatarUrl() { return avatarUrl; }
    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }
}