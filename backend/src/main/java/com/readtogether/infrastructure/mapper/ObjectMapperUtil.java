package com.readtogether.infrastructure.mapper;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Component;

import java.util.Collection;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class ObjectMapperUtil {

    private final ModelMapper modelMapper;

    public ObjectMapperUtil(ModelMapper modelMapper) {
        this.modelMapper = modelMapper;
    }

    public <Input, Output> Output map(final Input object, final Class<Output> clazz) {
        return modelMapper.map(object, clazz);
    }

    public <Input, Output> List<Output> mapAll(final Collection<Input> objectList, final Class<Output> clazz) {
        return objectList.stream()
                .map(obj -> map(obj, clazz))
                .collect(Collectors.toList());
    }
}